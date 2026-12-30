import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import { generate } from "./generate";
import { watch } from "./watch";

const options = {
    nocreate: {
        describe: "Disable the creation of a config file",
        type: "boolean",
    },
} as const;

export function main() {
    yargs(hideBin(process.argv))
        .scriptName("cve")
        .usage("$0 <cmd> [args]")
        .command(
            "generate",
            "Generate the .ts file from CSS files",
            options,
            async ({ nocreate }) => generate(nocreate),
        )
        .command(
            "watch",
            "Continuously watch and generate the .ts file from CSS files",
            options,
            async ({ nocreate }) => watch(nocreate),
        )
        .strict()
        .demandCommand(1)
        .parse();
}

main();
