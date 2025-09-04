# Tauri + React + Typescript

Touch input issue:
On touch monitor very quicky (fast/simultaneous) touch between `Window 1`/ `Window 1` buttons.

Valid single touches log

```
1756985635921 TouchList {0: Touch, length: 1}
1756985636091 TouchList {0: Touch, length: 1}
1756985636257 TouchList {0: Touch, length: 1}
1756985636410 TouchList {0: Touch, length: 1}
1756985648634 TouchList {0: Touch, length: 1}
```

But at a random moment, undefined behavior occurs

```
1756985636410 TouchList {0: Touch, length: 1}
1756985648634 TouchList {0: Touch, length: 1}
1756985648640 TouchList {0: Touch, 1: Touch, length: 2}      <=== single touch here and below, but touchlist containes multiple
1756985648730 TouchList {0: Touch, 1: Touch, 2: Touch, length: 3}
1756985649002 TouchList {0: Touch, 1: Touch, 2: Touch, 3: Touch, length: 4}
1756985650465 TouchList {0: Touch, 1: Touch, 2: Touch, 3: Touch, length: 4}
1756985654210 TouchList {0: Touch, 1: Touch, 2: Touch, 3: Touch, length: 4}
1756985654743 TouchList {0: Touch, 1: Touch, 2: Touch, 3: Touch, length: 4}
1756985655077 TouchList {0: Touch, 1: Touch, 2: Touch, 3: Touch, length: 4}
```

Here issue occurs, main window stop responding on single taps, because it thinks it's multi-touch. Buttons can;t be clicked. 
Cursor clicks with mouse or remote (vnc) works fine, problem happens on touch input only and can be fixed only with window reload or! click (not touch) on devtools window (which is impossible in production).

## Recommended IDE Setup

- [VS Code](https://code.visualstudio.com/) + [Tauri](https://marketplace.visualstudio.com/items?itemName=tauri-apps.tauri-vscode) + [rust-analyzer](https://marketplace.visualstudio.com/items?itemName=rust-lang.rust-analyzer)
