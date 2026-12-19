# Hi, I'm Karthik

I build small, honest AI tools and make reels about them as [@karthikodes](https://instagram.com/karthikodes): AI without the hype.
Lately I've been making local LLMs run faster on Apple Silicon.

## Open source

**[TensorFold](https://github.com/ashhart/TensorFold)**, an LLM inference engine for Metal, CUDA and Vulkan.
Six merged PRs, found and measured on an M4 Max:

- [#6480](https://github.com/ashhart/TensorFold/pull/6480): Qwen3.5 2B generates 10.7% faster on M4 Max (174 to 193 tokens/s), same output bits
- [#6327](https://github.com/ashhart/TensorFold/pull/6327): Qwen3.5 2B generates another 6.8% faster (188 to 201 tokens/s) by copying its state on the GPU
- [#7338](https://github.com/ashhart/TensorFold/pull/7338): Flash Next loads the Qwen4 35B MLX 4-bit checkpoint again
- [#7894](https://github.com/ashhart/TensorFold/pull/7894): the CLI tests compile on a Mac again
- [#6841](https://github.com/ashhart/TensorFold/pull/6841) and [#8026](https://github.com/ashhart/TensorFold/pull/8026): two stale Mac test expectations fixed

## Things I've made

| Project | What it does |
|---|---|
| [jobhound](https://github.com/karthikodes/jobhound) | Claude finds the jobs that fit you every morning, scored against the real job description |
| [claude-usage-monitor](https://github.com/karthikodes/claude-usage-monitor) | Your Claude Code usage limits in the macOS menu bar |
| [lean-coding-rules](https://github.com/karthikodes/lean-coding-rules) | Five rules for clean AI coding diffs, with the sources and none of the made-up stats |
| [drops](https://github.com/karthikodes/drops) | The free files from my reels |
