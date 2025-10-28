
const dateUtils = require('../../utils/defautils')
const utils = require("../../utils/index.js")
const {
SendverificationCode,
register,
option,
    smscode,
follow
} = require('../../api/login.js')
const {
    levelOption,
    sheng,
} = require('../../api/index.js')
Page({
data: {
     qishouzhanghao:'',
     qishoumima:'',
     qishouxingming:'',
   touxiang:'../../static/upload.png',
   tempPathtouxiang:'../../static/upload.png',
xingbieList:"男,女".split(','),
xingbieIndex:null,
     shoujihaoma:'',

    registerContainerClass: "",

},

async onLoad() {









},
onUnload() {
},
async onShow() {





    this.setData({
            xingbieList:  "男,女".split(',')
    })




},







async  register(){
if (this.data.qishouzhanghao == "") {
wx.showToast({
title: '请输入骑手账号',
icon: "none"
})
return;
}
if (this.data.qishoumima == "") {
wx.showToast({
title: '请输入骑手密码',
icon: "none"
})
return;
}
if (this.data.qishoumima2=="") {
wx.showToast({
title: '请输入确认骑手密码',
icon: "none"
})
return;
}
if (this.data.qishoumima !== this.data.qishoumima2) {
wx.showToast({
title: '骑手密码与确认骑手密码不一致!!',
icon: "none"
})
return;
}








  const resultObj={
        qishouzhanghao:this.data.qishouzhanghao,
        qishoumima:this.data.qishoumima,
        qishouxingming:this.data.qishouxingming,
        touxiang:this.data.touxiang,
        xingbie: this.data.xingbieList?.length ? this.data.xingbieList[this.data.xingbieIndex] : "",
        shoujihaoma:this.data.shoujihaoma,
  }
    const name="qishouzhanghao"
    const password="qishoumima"
    const res = await register("qishou", name, this.data[name],password , this.data[password], resultObj)
if (res.code == 0) {
wx.navigateTo({
url: '../login/login',
})
} else {
wx.showToast({
title: res.msg,
icon: "none"
})
}

}



});