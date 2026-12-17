---
name: zeroclip
description: Use ZeroClip MCP to turn long YouTube, TikTok, Twitch, X, Kick, Vimeo, or Google Drive videos into watermark-free 9:16/16:9 short clips, 2-Min Smart Recaps, 0-credit re-renders, or CapCut/Premiere XML timelines.
---

# ZeroClip AI Video Clipper Skill

Use this skill whenever the user wants to clip, condense, caption, reframe, or export long-form videos via ZeroClip's hosted MCP server (`https://zeroclip.app/api/mcp`).

## Available MCP Tools

1. **`check_credits`**
   - Always check `paid_member` and credit balance before launching paid-only modes or large long-video jobs.
   - Bonus/free credits expire per account rules; paid credit packs (`$3.90+` at `https://zeroclip.app/pricing`) unlock `smart_recap`, `export_project`, `clip_120m`+, and `clip_count > 5`.

2. **`youtube_highlights`** (0 credits)
   - Fast, free highlight discovery for `youtube.com` / `youtu.be` URLs. Returns candidate timestamps, titles, hooks, viral scores, and reasoning without rendering MP4s.

3. **`generate_clips`**
   - Generates watermark-free 1080p clips from YouTube, TikTok, Twitch, X, Kick, Vimeo, or public Google Drive URLs.
   - **Standard Multi-Clip Mode**: Set `clip_count` (`1-8`), `clip_length` (`auto`, `short`, `medium`, `long`), `aspect_ratio` (`9:16` default, `1:1`, `4:5`, `16:9`), `layout` (`auto`, `single`, `split`, `fit_blur`, `screen_pip`), `caption_style` (`hormozi`, `clean`, `neon`, etc.), and optional `caption_language` (31 languages), `remove_silences`, `voice_enhance`, `bgm_preset`, `compile_clips`.
   - **2-Min Smart Recap Mode** *(Paid accounts only)*: Set `smart_recap: true` to condense a 10–180 minute video into ONE cohesive 90–120s 3-act narrative reel (`cold_open` -> `beats` -> `closing`), defaulting to `9:16` (override with `aspect_ratio: "16:9"` if needed). Optionally set `recap_chapters: true` to burn chapter lower-third labels onto each beat.

4. **`get_job_status` / `list_jobs`**
   - Poll `get_job_status(job_id)` until `status` is `"succeeded"` or `"failed"`. Each completed clip includes `video_url`, `thumbnail_url`, `srt_url`, `source_task_id` (`zc_...`), and `clip_index`.

5. **`rerender_clip`** (0 credits, within 72 hours)
   - Adjust `trim_start_sec` / `trim_end_sec`, `edited_words`, `hook_text`, `caption_style`, `layout`, `aspect_ratio`, `remove_silences`, or `voice_enhance` using `source_task_id` + `clip_index` without spending extra credits.

6. **`export_project`** *(Paid accounts only, within 72 hours)*
   - Call `export_project(source_task_id, clip_index)` to download a `.zip` containing an editable CapCut draft, Premiere Pro XML, and `.srt` captions.

## Best Practices
- Confirm the user's target aspect ratio (`9:16` for Shorts/Reels/TikTok vs `16:9` for YouTube/recaps) and whether they want multiple standalone clips or one `smart_recap` summary.
- When `smart_recap` or `export_project` returns `payment_required`, direct the user to `https://zeroclip.app/pricing` (`$3.90+` Trial Pack) rather than retrying.
- Never share or log `ZEROCLIP_API_KEY`.
