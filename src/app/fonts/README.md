# Site fonts (self-hosted subsets)

All SIL Open Font License 1.1, downloaded from github.com/google/fonts (`ofl/...`), cut with fonttools:

| File | Font | Used for |
|---|---|---|
| brush.woff2 | Ma Shan Zheng | logo, brush characters |
| head.woff2 | ZCOOL XiaoWei | headings, numbers |
| body-300/400/500.woff2 | Zen Kaku Gothic New Light/Regular/Medium | text, labels, buttons |
| script.woff2 | Pinyon Script | the one accent line (basic Latin only) |

Characters kept: U+0020-007E, U+00A0-017F, U+2010-2027, U+2030-203A, U+2190-2193, U+22EF, U+2122, plus these Chinese
characters: 你合和女始宫家帝归愿数日星火爱牌生读运道钱阵

**New Chinese character in the code? Add it here and rebuild, or it shows in a fallback font.**

```bash
pip install fonttools brotli
pyftsubset MaShanZheng-Regular.ttf --unicodes="U+0020-007E,U+00A0-017F,U+2010-2027,U+2030-203A,U+2190-2193,U+22EF,U+2122" --text="你合和女始宫家帝归愿数日星火爱牌生读运道钱阵" --layout-features='*' --flavor=woff2 --output-file=brush.woff2
```

Same command for ZCOOLXiaoWei-Regular → head, ZenKakuGothicNew-Light/Regular/Medium → body-300/400/500.
Pinyon: `--unicodes="U+0020-007E,U+2019"` only.
