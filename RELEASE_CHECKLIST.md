# Release Validation Checklist — `arcade-racer-v0.1.0-engineering`

**Release Type:** Engineering Specification Pack  
**Status:** Engineering Pack Verified (Source/Build/Test checks intentionally unchecked because this is an engineering specification pack, not a source release.)

## Engineering Pack Checks (Applicable to `-engineering.zip`)

- [x] Version (`0.1.0`) consistent across `VERSION`, manifests, and docs
- [x] Architecture & system design documentation included (`docs/ARCHITECTURE.md`)
- [x] Implementation milestones `M00–M07` included (`docs/IMPLEMENTATION_PLAN.md`)
- [x] Physics, camera, visual, environment, and HUD contracts included
- [x] Reference configuration templates included (`config/`)
- [x] Asset & licensing matrix included (zero proprietary Asphalt assets)
- [x] License status honestly documented (`LICENSE.UNSELECTED.md`)
- [x] No API keys, local secrets, or development artifacts included
- [x] Archive structure inspected and clean
- [x] ZIP integrity verified (`ZipFile.testzip()`)
- [x] File-level `SHA256SUMS` generated
- [x] Release notes & changelog generated

## Source / Build Checks (Required later for `arcade-racer-v0.1.0-source.zip`)

- [ ] Correct Git commit or version tag selected
- [ ] Actual React/R3F/Rapier implementation & lockfile included
- [ ] Production build verification completed (`npm run build`)
- [ ] Automated & browser test verification completed (`npm test`)
