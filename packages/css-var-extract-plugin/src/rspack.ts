import type { RspackPluginInstance } from "@rspack/core";
import type { Config } from "css-var-extract";
import { createRspackPlugin } from "unplugin";
import { unpluginCssVarExtractFactory } from "./core/css-var-extract-plugin";

const CssVarExtractRspack: (options?: Partial<Config>) => RspackPluginInstance =
    createRspackPlugin(unpluginCssVarExtractFactory);

export default CssVarExtractRspack;
