// pages/edit/edit.js
const {
detail,
option,
update,
add,
list,
    follow,
    faceMatch,
    session,
    rubbish,
    baiduIdentify
} = require("../../api/index.js")

const des = require('../../utils/des.js')
const utils = require("../../utils/index.js")

Page({

/**
* 页面的初始数据
*/
data: {
    baseURL:'',
    sessionReadArr:[],

detailList: null,
id: "",
cross:"",
ruleForm:{},
userid:getApp().globalData.userInfo.id,
userInfo:getApp().globalData.userInfo,
ro:{
},

    caipinmingcheng:"",
    yonghuzhanghao:"",
    yonghuxingming:"",
    shoujihao:"",
    peisongshijian:"请选择时间",
showpeisongshijian:false,
    qishouzhanghao:"",
    qishouxingming:"",
    shoujihaoma:"",
shouhuozhuangtai: '已确认',
dizhi:"",
},

/**
* 生命周期函数--监听页面加载
*/
async onLoad(options) {
    if(!this.data.userid){
        let nowTable = wx.getStorageSync("nowTable");
        const res = await session(nowTable)
        getApp().globalData.userInfo=res.data
    }
    let baseURL =wx.getStorageSync('baseURL') + '/'
const id = getApp().globalData.detailId
    this.setData({
        refid:id,
        baseURL
    })
//人脸识别
this.setData({
        shouhuozhuangtaiList:  "已确认,未确认".split(',')
})



let  ro=this.data.ro
if(options?.cross){
var obj = wx.getStorageSync('crossObj');
for (var o in obj){
if(o=='caipinmingcheng'){
this.setData({
  'ruleForm.caipinmingcheng' : obj[o],
})
ro.caipinmingcheng = true;
continue;
}
if(o=='yonghuzhanghao'){
this.setData({
  'ruleForm.yonghuzhanghao' : obj[o],
})
ro.yonghuzhanghao = true;
continue;
}
if(o=='yonghuxingming'){
this.setData({
  'ruleForm.yonghuxingming' : obj[o],
})
ro.yonghuxingming = true;
continue;
}
if(o=='shoujihao'){
this.setData({
  'ruleForm.shoujihao' : obj[o],
})
ro.shoujihao = true;
continue;
}
if(o=='peisongshijian'){
this.setData({
  'ruleForm.peisongshijian' : obj[o],
})
ro.peisongshijian = true;
continue;
}
if(o=='qishouzhanghao'){
this.setData({
  'ruleForm.qishouzhanghao' : obj[o],
})
ro.qishouzhanghao = true;
continue;
}
if(o=='qishouxingming'){
this.setData({
  'ruleForm.qishouxingming' : obj[o],
})
ro.qishouxingming = true;
continue;
}
if(o=='shoujihaoma'){
this.setData({
  'ruleForm.shoujihaoma' : obj[o],
})
ro.shoujihaoma = true;
continue;
}
if(o=='shouhuozhuangtai'){
this.setData({
  'ruleForm.shouhuozhuangtai' : obj[o],
})
ro.shouhuozhuangtai = true;
continue;
}
if(o=='dizhi'){
this.setData({
  'ruleForm.dizhi' : obj[o],
})
ro.dizhi = true;
continue;
}
}
  let  statusColumnName=wx.getStorageSync('statusColumnName');
    statusColumnName=statusColumnName.replace('[',"").replace(']',"");
    this.setData({
        ro,
        cross:options?.cross,
        statusColumnName
    })
}

if(id){
// 如果上一级页面传递了id，获取改id数据信息
const   data=getApp().globalData.detailList
const  def_9=  "已确认"  ;
    this.data.shouhuozhuangtaiList.map((v, index) => {
        if (v == data.shouhuozhuangtai|| (v == def_9 && def_9 !=null)) {
            this.setData({
                    shouhuozhuangtaiIndex: index,
                    shouhuozhuangtai: v
            })
        }else if (this.data.shouhuozhuangtaiList.length == 1) {
            this.setData({
                    shouhuozhuangtaiIndex: 0,
                    shouhuozhuangtai: v,
                    shouhuozhuangtaiList:[def_9]
            })
        }
    })




const url = wx.getStorageSync("baseURL") + "/"
const detailList = data
this.setData({
detailList,
     caipinmingcheng: data.caipinmingcheng,
     yonghuzhanghao: data.yonghuzhanghao,
     yonghuxingming: data.yonghuxingming,
     shoujihao: data.shoujihao,
        peisongshijian:utils.getCurrentDate("yMDhms"),
     qishouzhanghao: data.qishouzhanghao,
     qishouxingming: data.qishouxingming,
     shoujihaoma: data.shoujihaoma,
     dizhi: data.dizhi,

});
//ss读取
let c = this.data
this.setData({
});

}



// ss读取
let sessionReadArr=[]
    let yonghuzhanghao= getApp().globalData.userInfo.yonghuzhanghao
    ro.yonghuzhanghao=true
    this.setData({
            yonghuzhanghao,
    })
    sessionReadArr.push('yonghuzhanghao')
    let yonghuxingming= getApp().globalData.userInfo.yonghuxingming
    ro.yonghuxingming=true
    this.setData({
            yonghuxingming,
    })
    sessionReadArr.push('yonghuxingming')
    let shoujihao= getApp().globalData.userInfo.shoujihao
    ro.shoujihao=true
    this.setData({
            shoujihao,
    })
    sessionReadArr.push('shoujihao')
ro.shouhuozhuangtai=true

this.setData({
cross:options?.cross,
ro,
id,
 sessionReadArr

})




},

getUUID () {
return new Date().getTime();
},
onUnload: function () {
console.log('页面被卸载，执行销毁操作');
},
onShow() {





this.setData({
        peisongshijian:utils.getCurrentDate("yMDhms")
})






},













































onpeisongshijianTap(){
this.setData({
    showpeisongshijian: true,
})
},
peisongshijianTap(e) {
this.setData({
    peisongshijian: e.detail.data
})

},
































async shouhuozhuangtaiChange(e) {
    const selectedIndex = e.detail.value;
    let  shouhuozhuangtai=this.data.shouhuozhuangtaiList[selectedIndex]
    this.setData({
            shouhuozhuangtaiIndex: selectedIndex,
            shouhuozhuangtai
    });},








dizhiInput(e) {
this.setData({
        dizhi: e.detail.value // 每次输入变化时更新文本框的值
});
},







async submit() {
    let that = this
    var query = wx.createSelectorQuery();
    // 在 Page 中的某个方法中调用

    query.select('#dizhi').boundingClientRect();
    query.exec(function (res) {
        //res就是 所有标签为v1的元素的信息 的数组
        that.setData({
        dizhi: res[0].dataset.info
        })
    })





if(this.data.peisongshijian=="请选择配送时间"){
this.setData({
        peisongshijian:""
})

}






    const baseURL = wx.getStorageSync('baseURL') + "/"
    const regex = new RegExp(baseURL, "g");
const obj={
    caipinmingcheng: this.data. caipinmingcheng,
    yonghuzhanghao: this.data. yonghuzhanghao,
    yonghuxingming: this.data. yonghuxingming,
    shoujihao: this.data. shoujihao,
    peisongshijian: this.data. peisongshijian,
    qishouzhanghao: this.data. qishouzhanghao,
    qishouxingming: this.data. qishouxingming,
    shoujihaoma: this.data. shoujihaoma,
    shouhuozhuangtai: this.data. shouhuozhuangtai,
    dizhi:this.data. dizhi,
}
const detailId= getApp().globalData.detailId
const tableName= `peisongxinxi`

//跨表计算判断
    var obj2;
    var  ruleForm=obj
    obj2 = ruleForm
    this.data.refid==""? ruleForm['refid']= getApp().globalData.detailId:""
    ruleForm['userid']=getApp().globalData.userInfo.id
    var userInfo=getApp().globalData.userInfo


const sessionReadArr=this.data.sessionReadArr




                            ruleForm['yonghuzhanghao']=this.data.yonghuzhanghao




                            ruleForm['yonghuxingming']=this.data.yonghuxingming








                            ruleForm['peisongshijian']=this.data.peisongshijian
















    if(this.data.shouhuozhuangtaiList[this.data.shouhuozhuangtaiIndex]==undefined ){
        wx.showToast({
            icon: "none",
            title: `收货状态不能为空`,
        })
        return
    }




                            ruleForm['dizhi']=this.data.dizhi







    //更新跨表属性
    var crossuserid;
    var crossrefid;
    var crossoptnum;

    if(this.data.cross) {
        wx.setStorageSync('crossCleanType', true);
        var statusColumnName = wx.getStorageSync('statusColumnName');
        if (statusColumnName != '') {
                obj2 = wx.getStorageSync('crossObj');
            if (!statusColumnName.startsWith("[")) {
                for (var o in obj2) {
                    if (o == statusColumnName) {
                        obj2[o] = statusColumnValue;
                    }

                }
                var table = wx.getStorageSync('crossTable');
                 await update(table, obj2)
            } else {

                crossuserid =getApp().globalData.userInfo.id
                crossrefid =  this.data.id
                crossoptnum = wx.getStorageSync('statusColumnName');
                crossoptnum = crossoptnum.replace(/\[/, "").replace(/\]/, "");
                            }
        }
    }
    this.data.cross ? (crossrefid = this.data.id, crossuserid = getApp().globalData.userInfo.id) : ""

        if(crossrefid && crossuserid) {
            ruleForm['crossuserid'] = getApp().globalData.userInfo.id
            ruleForm['crossrefid'] =this.data.id

            this.setData({
                ruleForm
            })
            let params = {
                page: 1,
                limit: 10,
                crossuserid: crossuserid,
                crossrefid: crossrefid,
            }
                        const tips = wx.getStorageSync('tips')
            let corssRes = await list(`peisongxinxi`, params)
            crossoptnum = wx.getStorageSync('statusColumnName');
            crossoptnum = crossoptnum.match(/\d+/g);
            if (corssRes.data.total >= parseInt(crossoptnum)) {
                wx.showToast({
                    icon: "none",
                    title: tips,
                })
                                wx.removeStorageSync('crossCleanType');
                return ;
            }
            else {


//跨表计算










if (ruleForm.id) {
await update(`peisongxinxi`, ruleForm)
}
else {
await add(`peisongxinxi`, ruleForm)
            }
        }


        }
        else {


//跨表计算
if (ruleForm.id) {
await update(`peisongxinxi`, ruleForm)
}
else {
await add(`peisongxinxi`, ruleForm)
            }
        }
getApp().globalData.editorContent=''
wx.showToast({
title: '提交成功',
icon: "none"
})

            const preId = getApp().globalData.detailId
            let res = await detail(table, preId)
            getApp().globalData.detailList = res.data
            wx.navigateBack({
                delta: 1,
                complete: () => {
                    // 触发事件通知，传递需要更新的数据
                    const pages = getCurrentPages();
                    if (pages.length >= 1) {
                        const prePage = pages[pages.length - 1];
                        prePage.onLoad(); //
                    }
                }
            })













 },

onHide() {

},

/**
* 生命周期函数--监听页面卸载
*/
onUnload() {

},


/**
* 页面相关事件处理函数--监听用户下拉动作
*/
onPullDownRefresh() {

},

/**
* 页面上拉触底事件的处理函数
*/
onReachBottom() {

},

/**
* 用户点击右上角分享
*/
onShareAppMessage() {

}
})