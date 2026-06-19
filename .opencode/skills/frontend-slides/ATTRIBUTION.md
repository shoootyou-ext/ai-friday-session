# Attribution

**Source:** https://github.com/zarazhangrui/frontend-slides  
**Author:** zarazhangrui  
**License:** MIT  

Adopted as a teaching example of the Skill level in this multi-agent demo.

## Local modifications

We applied security hardening to the third-party scripts in `scripts/`:
- **Version pinning:** `vercel@54.14.2`, `playwright@1.61.0` (exact versions)
- **Path sanitization:** image extension validation, `basename()` wrapping in `extract-pptx.py`
- **Safe script guards:** `rm -rf` guarded with directory existence checks
- **Warning comments:** embedded third-party code flagged for review

These modifications intentionally diverge from upstream. Original MIT license preserved.
