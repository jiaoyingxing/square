import { Notice, Plugin } from "obsidian";
import {
  DEFAULT_SETTINGS,
  SquarePlaceholderSettingTab,
  type SquarePlaceholderSettings
} from "./settings";

const PLACEHOLDER_MESSAGE =
  "Square 1.0.0 public source placeholder. Product features are intentionally excluded.";

/**
 * Frozen placeholder derived from the archived Square v1.0 DataviewJS release.
 *
 * The original vault scanning, note creation, check-in mutation, navigation,
 * charts, licensing, and current product implementation are intentionally absent.
 */
export default class SquarePlaceholderPlugin extends Plugin {
  override settings: SquarePlaceholderSettings = DEFAULT_SETTINGS;

  override async onload(): Promise<void> {
    await this.loadSettings();

    this.addRibbonIcon("layout-grid", "Square source sample", () => {
      this.showPlaceholderNotice();
    });

    this.addCommand({
      id: "open-source-sample-notice",
      name: "Open source sample notice",
      callback: () => {
        this.showPlaceholderNotice();
      }
    });

    this.addSettingTab(new SquarePlaceholderSettingTab(this.app, this));

    if (this.settings.showNoticeOnLoad) {
      this.showPlaceholderNotice();
    }
  }

  async loadSettings(): Promise<void> {
    const stored = (await this.loadData()) as Partial<SquarePlaceholderSettings> | null;
    this.settings = {
      ...DEFAULT_SETTINGS,
      ...(stored ?? {}),
      showNoticeOnLoad: Boolean(stored?.showNoticeOnLoad)
    };
  }

  async updateSettings(patch: Partial<SquarePlaceholderSettings>): Promise<void> {
    this.settings = { ...this.settings, ...patch };
    await this.saveData(this.settings);
  }

  private showPlaceholderNotice(): void {
    new Notice(PLACEHOLDER_MESSAGE);
  }
}
