---
title: "2026 云南省信息通信网络安全竞赛（高等院校专场）WP"
published: 2026-12-05
description: "Misc 的 login_ghost 与 Crypto 的 encoding_ladder 两道题的解出记录。"
image: 'cover.jpg'
tags: [CTF, Misc, Crypto, WP]
direction: ["Misc", "Crypto"]
category: 做题记录
draft: false
lang: ''
---


## Misc login_ghost

打开文件，ctrl+f搜索flag，然后百分号url解码出

![image-20261205174027371](image-20261205174027371.png)

## crypto ncoding_ladder

![image-20261205174124186](image-20261205174124186.png)

这是提示

![image-20261205174143310](image-20261205174143310.png)

这是需要解码的payload，先base64解码

![image-20261205174232719](image-20261205174232719.png)

得到666c6167253742656e6330643372735f3472335f6e30745f637279707430253744

再十六进制转字符串![image-20261205174351017](image-20261205174351017.png)

得到

flag%7Benc0d3rs_4r3_n0t_crypt0%7D

最后百分号url解码

flag{enc0d3rs_4r3_n0t_crypt0}

得到

