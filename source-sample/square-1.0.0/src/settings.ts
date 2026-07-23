import { App, PluginSettingTab, Setting } from "obsidian";
import type SquarePlaceholderPlugin from "./main";

export interface SquarePlaceholderSettings {
  showNoticeOnLoad: boolean;
}

export const DEFAULT_SETTINGS: SquarePlaceholderSettings = {
  showNoticeOnLoad: false
};

export class SquarePlaceholderSettingTab extends PluginSettingTab {
  constructor(app: App, private readonly plugin: SquarePlaceholderPlugin) {
    super(app, plugin);
  }

  override display(): void {
    const { containerEl } = this;
    containerEl.empty();

    new Setting(containerEl)
      .setName("Source sample")
      .setDesc(
        "This frozen public placeholder intentionally excludes production feature implementations."
      )
      .setHeading();

    new Setting(containerEl)
      .setName("Show placeholder notice on load")
      .setDesc("Displays a notice to make the sample-only runtime explicit.")
      .addToggle(toggle =>
        toggle
          .setValue(this.plugin.settings.showNoticeOnLoad)
          .onChange(async value => {
            await this.plugin.updateSettings({ showNoticeOnLoad: value });
          })
      );
  }
}
