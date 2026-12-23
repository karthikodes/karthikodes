<p align="center">
  <img src="header.svg" width="100%" alt="Karthik Reddy: builds AI agents and automation. Next up: making games run faster on Mac.">
</p>

<p align="center"><samp>
  <a href="https://karthikodes.com">karthikodes.com</a> ·
  <a href="https://instagram.com/karthikodes">instagram</a> ·
  <a href="https://github.com/karthikodes/drops">free drops</a>
</samp></p>

### `~/now`

> 🎮 **Coming soon: faster Windows games on Mac.** A shorter DirectX 12 to Metal 4 path, tested first on ARK: Survival Ascended on Apple Silicon.

### `~/projects`

<table>
<tr>
<td width="33%" valign="top">

**🐺 [jobhound](https://github.com/karthikodes/jobhound)**<br>
Claude finds the jobs that fit you every morning and says why. No auto-apply.

</td>
<td width="33%" valign="top">

**📊 [claude-usage-monitor](https://github.com/karthikodes/claude-usage-monitor)**<br>
Your Claude Code limits in the macOS menu bar, with reset timers and alerts.

</td>
<td width="33%" valign="top">

**✂️ [lean-coding-rules](https://github.com/karthikodes/lean-coding-rules)**<br>
Five rules for clean AI coding diffs. Sourced, with no made-up stats.

</td>
</tr>
</table>

### `~/open-source`

Fixes I've sent upstream after testing on my Mac:

- **[TensorFold](https://github.com/ashhart/TensorFold)**, an LLM inference engine: 10 merged. Qwen3.5 2B decodes about 10% faster on an M4 Max ([#6480](https://github.com/ashhart/TensorFold/pull/6480)), and the Mac test builds compile again ([#10622](https://github.com/ashhart/TensorFold/pull/10622)).
- **[Opensky](https://github.com/saadkamal/opensky)**, a voice-controlled desktop agent: 6 merged. Its CLI and its AI now point to Movies on a Mac instead of a missing Videos folder ([#558](https://github.com/saadkamal/opensky/pull/558), [#563](https://github.com/saadkamal/opensky/pull/563)), and a login test no longer leaves 18 temp folders per run ([#560](https://github.com/saadkamal/opensky/pull/560)).
- **[claude-mem](https://github.com/thedotmack/claude-mem)**, a memory plugin for Claude Code: 1 merged. A background refresh running under another user account is no longer marked as failed ([#7726](https://github.com/thedotmack/claude-mem/pull/7726)).
