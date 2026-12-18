# R09 LFS archive · verified 19 December 2026, 03:57:13 CST

After the verified 1f2f68c push and return of 02_Git.md, the workstation matched the two official R09 recordings to the delivered SHA-256 list. The previous project rule archives individual official MP4s. The new commit adds only these two paths to .gitattributes and the two LFS pointers, totaling 45,692,944 content bytes. The R09 runtime FP02 v3 and four R08 runtime images were already covered by the first push. Earlier untracked R08 evidence was left as found.

git lfs push origin main reported 2/2, 46 MB, done. The subsequent normal push retained the hook, whose 2/2 line showed 0 B/s. This is the same pair. Both commands exited 0. The remote main ref matched 5b38480470145cf6faf2d158a92d37a8b1111b4a at 03:55:33. The seven-commit range since 7d0ba2f contained seven distinct LFS objects, totaling 100,942,848 bytes.

A scoped git lfs fetch from origin at that final commit into an empty independent local LFS cache returned 0. All seven retrieved objects matched both length and SHA-256. git lfs push --dry-run origin main reported zero remaining. No local LFS entities were removed. No further upload due. The original Editor review remains subject to owner approval.

| Object path | Bytes | Verified SHA-256 |
|---|---:|---|
| Assets/_Project/Art/Backgrounds/S3_TombCorridor/GateStone_R08.png | 7009850 | bfeece24530a7611d6d04f6ae9d548b2adf60befe73ee3085ec97fc36950ef8a |
| Assets/_Project/Art/Storyboards/Iron_Pulse_Memory/FP02_U3_fallen_cross_composite_v3.png | 4006528 | 1c025af7ed9b2153d62eda5e64fed30f6f29bfae54cc2ed49982d3c7e38db8a9 |
| Assets/_Project/Art/Storyboards/S3_Hairpin_Memory/S3_HM_01_Relic_R08.png | 271310 | ca6796ce85d57da1db92df34f495bafcbe67fb3599bac629ea14d93b6cf09c91 |
| Assets/_Project/Art/Storyboards/S3_Hairpin_Memory/S3_HM_02_Painting_R08.png | 21429806 | a93004909f7eba9cfdbfa06f5f6341960fb9697b1c66d04a50e90a184105faed |
| Assets/_Project/Art/Storyboards/S3_Hairpin_Memory/S3_HM_03_Wearing_R08.png | 22532410 | eba3eb7dcf3aef3707edb622dadc792997a0cf39356ab9e4fc5532ef1e676724 |
| Docs/References/S3_Corridor_Playtest_R09/Corridor_R09.mp4 | 21581337 | c4cb5600ede6fe1f638f2c21200272f5a48da53edddfbe8b2cb759b551483b85 |
| Docs/References/S3_Corridor_Playtest_R09/Forest_R09.mp4 | 24111607 | 93fa452f9211e35f5ab56bcb68b3aab6ae29895f2eddadc8656ee65c84a7edaa |
