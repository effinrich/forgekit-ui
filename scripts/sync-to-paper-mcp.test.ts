import assert from "node:assert/strict"
import { test } from "node:test"
import { createLocalJWKSet, exportJWK, generateKeyPair, SignJWT } from "jose"
import { parseJwtPayload } from "./sync-to-paper-mcp.ts"

const PAPER_OAUTH_ISSUER = "https://login.paper.design"

async function signedAccessToken(alg: "EdDSA" | "ES256", sub: string) {
  const { publicKey, privateKey } = await generateKeyPair(alg, { extractable: true })
  const jwk = await exportJWK(publicKey)
  jwk.kid = sub
  const jwks = createLocalJWKSet({ keys: [jwk] })
  const token = await new SignJWT({ sub, aud: "https://mcp.paper.design" })
    .setProtectedHeader({ alg, kid: sub })
    .setIssuer(PAPER_OAUTH_ISSUER)
    .setExpirationTime("2h")
    .sign(privateKey)
  return { token, jwks }
}

function tamperPayload(token: string): string {
  const parts = token.split(".")
  const payload = Buffer.from(
    JSON.stringify({
      sub: "attacker",
      aud: "https://mcp.paper.design",
      iss: PAPER_OAUTH_ISSUER
    })
  ).toString("base64url")
  return `${parts[0]}.${payload}.${parts[2]}`
}

test("parseJwtPayload trusts a Paper access token only when its signature verifies", async () => {
  for (const alg of ["EdDSA", "ES256"] as const) {
    const { token, jwks } = await signedAccessToken(alg, alg)
    const payload = await parseJwtPayload(token, jwks)
    assert.equal(payload?.sub, alg)

    const forged = tamperPayload(token)
    assert.notEqual(forged, token)
    assert.equal(await parseJwtPayload(forged, jwks), null)
  }
})
