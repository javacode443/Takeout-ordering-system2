const GET = 'get';
const POST = 'post';
 const baseURL = "http://localhost:8080/cl5033434"
wx.setStorageSync('baseURL', baseURL)
module.exports = function (options) {
    return new Promise(function (resolve, reject) {
        let header = {
            'content-type': 'application/json'
        };
        wx.setStorageSync('baseURL', baseURL)
        const token = wx.getStorageSync('token')
        token ? header['Token'] = token : ''
        wx.request({
            url: baseURL + options.url,
            method: options.method,
            data: options.method === POST ? JSON.stringify(options.data) : options.data,
            header: header,
            success(res) {
                // 请求到接口前页面展示loading
                wx.showLoading({
                    title: '加载中...',
                    success: function () {
                                                                                                                                                                        resolve(res.data)
                    }
                })
            },
            fail: function (err) {
                // 请求失败
                reject(err)
                wx.showToast({
                    title: '网络繁忙，请稍后重试~',
                    icon: 'none'
                })
            },
            complete: function () {
                // 配对使用（loading消失）
                wx.hideLoading();
            }
        })
    })
}