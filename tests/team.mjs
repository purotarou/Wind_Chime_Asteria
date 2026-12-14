import { test } from 'node:test'
import assert from 'node:assert/strict'
import { billingGuard, claudeGuard, quota, pack } from '../tools/team.mjs'
test('external API routes stop the helper before any request', () => {
  for (const k of [
    'ANTHROPIC_API_KEY',
    'ANTHROPIC_AUTH_TOKEN',
    'CLAUDE_CODE_USE_BEDROCK',
    'ANTHROPIC_BASE_URL',
  ])
    assert.throws(() => billingGuard('claude', { [k]: 'test' }))
  for (const k of [
    'GEMINI_API_KEY',
    'GOOGLE_API_KEY',
    'GOOGLE_GENAI_USE_VERTEXAI',
    'GOOGLE_APPLICATION_CREDENTIALS',
  ])
    assert.throws(() => billingGuard('gemini', { [k]: 'test' }))
})
test('verify first party Claude Pro and both Gemini time windows', () => {
  const good = {
    loggedIn: true,
    authMethod: 'claude.ai',
    apiProvider: 'firstParty',
    subscriptionType: 'pro',
  }
  assert.ok(claudeGuard(good))
  assert.throws(() => claudeGuard({ ...good, loggedIn: false }))
  assert.throws(() => claudeGuard({ ...good, authMethod: 'apiKey' }))
  const state = {
    status: 'SUCCESS',
    command: {
      data: {
        groups: [
          {
            name: 'Gemini Models',
            buckets: [
              { id: 'gemini-weekly', remaining_fraction: 0.71 },
              { id: 'gemini-5h', remaining_fraction: 0.1 },
            ],
          },
        ],
      },
    },
  }
  assert.equal(quota(state), '71% / 10%')
  state.command.data.groups[0].buckets[1].remaining_fraction = 0.09
  assert.throws(() => quota(state))
  assert.throws(() => quota({}))
})
test('stable task identity and input boundary', async () => {
  await assert.rejects(pack('../outside'))
  const a = await pack('rig-tests')
  const b = await pack('rig-tests')
  assert.deepEqual(Object.keys(a.sources), ['src/drift.js'])
  assert.equal(a.hash, b.hash)
  assert.notEqual(a.hash, (await pack('rig-check')).hash)
})
