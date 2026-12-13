/**
 *
 * Iniquity Init
 * @module Init
 * @summary The super cool command line interface to Iniquity.
 * @example Invoking via the shell
 * ```shell
 * iq init --help
 * ```
 * @example Invoking via yargs programatically
 * ```typescript
 * import Init from "@iniquitybbs/cli/dist/src/commands/init"
 * const init: yargs.CommandModule = new Init()
 * ```
 */

/*
-$a. ------------------ .a$ ---------------------------- %$!, ----------------%
 `$¸   .%$$^¸$$aa.     .¸$`        .        .a$a$$.      `¸$%  $a$.        .
-.aaa$ $$$$'- $$$$$.- $aaa. -.a%$^"$$aa -- .$$$$$'- $$a. $aaa. `$,$ ----------%
;$$$$',a$a$  d$%$$$$$,'$$$$;$$$$$  $$$$$., $$%$$"  d$a$$ '$$$$; $$$   .a%$  $$a
:$$$$;$$$$%; Z$$$$$$$$;$$$$:$$$$$. $$$$^$,;$$&$$   Z$$$$,;$$$$.a$$$a..$$$   $$$
.$$$$ `$$$$.  $$$%$$$' $$$$.`$$$$  $$%$$$$ `$$$$.   $%$$$ $$$$""$$$" $$$$:  a$$
 `$$$a.$$%$   $$$$$$';a$$$`  `¸$$aa$$$$&$': `$$$$a. $$$$'a$$$`.$$'$  $$$$;  $$$
%-----.------ $$$$'--------------- $$%$$' -- `¸$$$$$%$¸' ---- $$¸$a. `"$&$$//$%$
dz      .   .:'¸'     .        .   $$$$'     .        .       `¸$$$$y.     `$$&
%--------- a`-----------.--------- $$¸' -----.------------.---------------- $$$
   .      !a    . .    .      .   .:'   .  .                  .        .:.a$$$¸
.      .  '$a,          .        a` .   'a          .   .             s` .  . .
      .    ¸$Aa         .       !a       a!      .    .         ..   %s      .s
   .         ¸¸'     . .        '$$Aa.aA$$'        . .               `!$%a.a%//$
==============================================================================
   t h e    i n i q u i t y    b u l l e t i n   b o a r d   s y s t e m
==============================================================================
*/

import yargs from "yargs"
import path from "path"
import fs from "fs"
import { exec } from "child_process"
import { promisify } from "node:util"

const execAsync = promisify(exec)

const TEMPLATE_CHOICES = ["eternity", "euphoria"] as const
type TemplateName = typeof TEMPLATE_CHOICES[number]

const SKIP_COPY_NAMES = new Set(["node_modules", ".git"])

/**
 * Resolve a template directory from the published @iniquitybbs/templates package
 * or from the monorepo layout when developing locally.
 * @param templateName
 */
export function resolveTemplateDir(templateName: string): string {
    const candidates: string[] = []

    try {
        const pkgJson = require.resolve("@iniquitybbs/templates/package.json")
        candidates.push(path.join(path.dirname(pkgJson), "src", templateName))
    } catch {
        // Package may be unavailable outside a normal install; try monorepo paths next.
    }

    // Built CLI: packages/cli/dist/src/commands -> packages/templates/src/<name>
    // Source / tsx: packages/cli/src/commands -> packages/templates/src/<name>
    candidates.push(
        path.resolve(__dirname, "..", "..", "..", "..", "templates", "src", templateName),
        path.resolve(__dirname, "..", "..", "..", "templates", "src", templateName)
    )

    for (const candidate of candidates)
        if (fs.existsSync(path.join(candidate, "iniquity.ts")) || fs.existsSync(path.join(candidate, "package.json"))) return candidate

    throw new Error(
        `Could not find Iniquity template "${templateName}". Tried:\n` +
            candidates.map((c) => `  - ${c}`).join("\n") +
            `\nEnsure @iniquitybbs/templates is installed (it is a dependency of @iniquitybbs/cli).`
    )
}

/**
 *
 * @param src
 */
function shouldCopy(src: string): boolean {
    return !SKIP_COPY_NAMES.has(path.basename(src))
}

/**
 * Recursively copy a template into the destination directory.
 * @param srcDir
 * @param destDir
 */
export function copyTemplate(srcDir: string, destDir: string): void {
    if (!fs.existsSync(srcDir)) throw new Error(`Template source does not exist: ${srcDir}`)

    fs.mkdirSync(destDir, { recursive: true })
    fs.cpSync(srcDir, destDir, {
        recursive: true,
        force: true,
        filter: shouldCopy
    })
}

/**
 *
 * @param destDir
 * @param templateName
 */
function assertScaffolded(destDir: string, templateName: string): void {
    const marker = path.join(destDir, "iniquity.ts")
    if (!fs.existsSync(marker))
        throw new Error(`Scaffolding failed for template "${templateName}": expected ${marker} after copy, but it was not created.`)
}

/**
 * Iniquity CLI
 * @summary The main entry into all iniquity cli commands that are available.
 * @implements {yargs.CommandModule}
 */
export class Init implements yargs.CommandModule {
    public command = "init [options]"
    public describe = "Initialize the current directory as an iniquity 3 application."

    public builder = (yargs: yargs.Argv) => {
        return yargs
            .options("name", {
                type: "string",
                default: "iniquity",
                describe: "Provide a name for your iniquity system.",
                demandOption: false
            })
            .options("template", {
                type: "string",
                default: "eternity",
                choices: [...TEMPLATE_CHOICES],
                describe: "Specify a template to use when constructing your new iniquity bbs.",
                demandOption: false
            })
            .options("theme", {
                type: "string",
                default: "iq3theme",
                choices: ["iq3theme", "bookauh"],
                describe: "Specify a theme to use when constructing your new iniquity bbs.",
                demandOption: false
            })
            .options("skip-install", {
                type: "boolean",
                default: false,
                describe: "Skip running npm install after scaffolding the template.",
                demandOption: false
            })
            .pkgConf("iniquity", path.join(__dirname))
    }

    public async handler(argv: yargs.Arguments): Promise<void> {
        const template = argv.template as TemplateName
        const destDir = process.cwd()
        const skipInstall = Boolean(argv["skip-install"] ?? argv.skipInstall)

        try {
            const srcDir = resolveTemplateDir(template)
            copyTemplate(srcDir, destDir)
            assertScaffolded(destDir, template)

            console.log(`Iniquity template ${template} installed.`)

            if (!skipInstall) {
                try {
                    await execAsync("npm install", { cwd: destDir })
                    console.log(`Template ${template} dependencies installed.`)
                } catch (err) {
                    const message = err instanceof Error ? err.message : String(err)
                    throw new Error(`Failed to install template dependencies: ${message}`)
                }
            }
        } catch (err) {
            const message = err instanceof Error ? err.message : String(err)
            console.error(`[iq init] ${message}`)
            process.exitCode = 1
        }
    }
}

const init: yargs.CommandModule = new Init()
export default init
