/*
 * @描述: 小程序展示位接口（轮播图/弹窗图片）
 * @版本:
 * @作者:
 * @日期: ${year}-${month}-${day}
 * @最后编辑者: sueRimn
 * @最后编辑时间: ${year}-${month}-${day} ${hour}:${minute}:${second}
 */
const { Op } = require("sequelize");
const util = require("../../../utils/util.js");
const { Banner, Popup } = require("../../../models/Summary.js");


/**
 * 生效时间条件：startTime/endTime 为空视为不限制
 */
const effectiveTimeWhere = () => {
    const now = new Date();
    return [
        { [Op.or]: [{ startTime: null }, { startTime: { [Op.lte]: now } }] },
        { [Op.or]: [{ endTime: null }, { endTime: { [Op.gte]: now } }] }
    ];
};

// 轮播图展示（按位置编码）
exports.bannerDisplay = async (req, res) => {
    try {
        const { positionCode } = req.query;
        if (!positionCode) return res.json(util.fail("位置编码不能为空"));

        const rows = await Banner.findAll({
            where: {
                positionCode,
                status: 1, // 启用
                [Op.and]: effectiveTimeWhere()
            },
            attributes: { exclude: ["createdAt", "updatedAt"] },
            order: [["sort", "DESC"], ["id", "ASC"]] // 排序号越大越靠前
        });

        return res.json(util.success("获取成功", rows));

    } catch (error) {
        return res.json(util.fail("系统出错", error.message));
    }
}

// 弹窗图片展示（按位置编码）
exports.popupDisplay = async (req, res) => {
    try {
        const { positionCode } = req.query;
        if (!positionCode) return res.json(util.fail("位置编码不能为空"));

        const rows = await Popup.findAll({
            where: {
                positionCode,
                status: 1, // 启用
                [Op.and]: effectiveTimeWhere()
            },
            attributes: { exclude: ["createdAt", "updatedAt"] },
            order: [["id", "DESC"]]
        });

        return res.json(util.success("获取成功", rows));

    } catch (error) {
        return res.json(util.fail("系统出错", error.message));
    }
}
