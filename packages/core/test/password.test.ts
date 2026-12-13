import { describe, it, before, after } from "node:test"
import assert from "node:assert/strict"
import * as fs from "fs"
import * as os from "os"
import * as path from "path"
import {
    IQUser,
    JSONUserDatabase,
    setUserDatabase,
    hashPassword,
    hashPasswordLegacySha256,
    verifyPasswordHash
} from "../src/user"

describe("password hashing (scrypt)", () => {
    let tmpDir: string

    before(() => {
        tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "iq-user-"))
        setUserDatabase(new JSONUserDatabase(tmpDir))
    })

    after(() => {
        fs.rmSync(tmpDir, { recursive: true, force: true })
    })

    it("hashes with salted scrypt self-describing format", () => {
        const hash = hashPassword("s3cret!")
        assert.match(hash, /^scrypt\$16384\$8\$1\$[0-9a-f]+\$[0-9a-f]+$/)
        const again = hashPassword("s3cret!")
        assert.notEqual(hash, again, "random salt should change the stored hash")
    })

    it("verifies a valid password", () => {
        const hash = hashPassword("correct-horse")
        const result = verifyPasswordHash("correct-horse", hash)
        assert.equal(result.ok, true)
        assert.equal(result.needsUpgrade, false)
    })

    it("rejects a wrong password", () => {
        const hash = hashPassword("correct-horse")
        const result = verifyPasswordHash("wrong-password", hash)
        assert.equal(result.ok, false)
        assert.equal(result.needsUpgrade, false)
    })

    it("upgrades a legacy SHA-256 hash on successful login", () => {
        const handle = "legacyuser"
        const password = "legacy-pass"
        const legacyHash = hashPasswordLegacySha256(password)

        const db = new JSONUserDatabase(tmpDir)
        setUserDatabase(db)
        const created = db.create({
            handle,
            passwordHash: legacyHash
        })
        assert.ok(created)
        assert.equal(created!.passwordHash, legacyHash)

        const user = new IQUser({ handle })
        assert.equal(user.login(password), true)

        const reloaded = db.load(handle)
        assert.ok(reloaded)
        assert.match(reloaded!.passwordHash, /^scrypt\$/)
        assert.notEqual(reloaded!.passwordHash, legacyHash)

        // Login still works after upgrade
        const user2 = new IQUser({ handle })
        assert.equal(user2.login(password), true)
        assert.equal(user2.login("nope"), false)
    })

    it("registers new users with scrypt hashes", () => {
        const user = new IQUser({ handle: "newbie", password: "fresh-pass" })
        assert.equal(user.register(), true)
        const data = user.getRawData()
        assert.ok(data)
        assert.match(data!.passwordHash, /^scrypt\$/)
    })
})
