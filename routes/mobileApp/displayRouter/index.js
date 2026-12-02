
const express = require("express")
const router = express.Router()

const displayController = require("./display.js")

// 轮播图展示（按位置编码）
router.get("/banner", displayController.bannerDisplay)
// 弹窗图片展示（按位置编码）
router.get("/popup", displayController.popupDisplay)

module.exports = router
