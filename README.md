# app-itonami-messenger (archived)

This repository is archived. It was merged into
[`network-awai/app-yoro`](https://github.com/network-awai/app-yoro) on
2026-12-16 (codex:yoro-name-clash, network-awai/app-yoro#7).

It described itself as a real-time team messaging platform with channels,
direct messages and thread replies, which is the product Yoro is. By the time of
the merge it held only Yoro's private-message delivery core, under the namespace
`yoro.*`. In app-yoro that core is now the `todoke.*` delivery layer (届け,
delivery):

| Here | In app-yoro |
|---|---|
| `otehon/src/yoro/` | `otehon/src/todoke/` |
| `otehon/test/yoro/` | `otehon/test/todoke/` |
| `otehon/verify-local.sh` | `otehon/verify-local.mts` |
| everything else | `archive/cloud-itonami-app-itonami-messenger/` (see its README for what was dropped and why) |

Do not add new work here.
