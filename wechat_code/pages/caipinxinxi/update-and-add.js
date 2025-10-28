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

    shangjiamingcheng:"",
    caipinmingcheng:"",
        caipinfenleiList:"${column.customize}".split(','),
        caipinfenleiIndex:null,
    tupian:"",
    shuliang:"",
    shangjiashijian:"请选择时间",
showshangjiashijian:false,
price: '0',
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
const caipinfenleires = await option('caipinfenlei/caipinfenlei')
        caipinfenleires.data.unshift('请选择菜品分类')
this.setData({
        caipinfenleiList: caipinfenleires.data
})


let  ro=this.data.ro
if(options?.cross){
var obj = wx.getStorageSync('crossObj');
for (var o in obj){
if(o=='shangjiamingcheng'){
this.setData({
  'ruleForm.shangjiamingcheng' : obj[o],
})
ro.shangjiamingcheng = true;
continue;
}
if(o=='caipinmingcheng'){
this.setData({
  'ruleForm.caipinmingcheng' : obj[o],
})
ro.caipinmingcheng = true;
continue;
}
if(o=='caipinfenlei'){
this.setData({
  'ruleForm.caipinfenlei' : obj[o],
})
ro.caipinfenlei = true;
continue;
}
if(o=='tupian'){
this.setData({
  tupianPath :baseURL+ obj[o].split(",")[0],
})
ro.tupian = true;
continue;
}
if(o=='shuliang'){
this.setData({
  'ruleForm.shuliang' : obj[o],
})
ro.shuliang = true;
continue;
}
if(o=='shangjiashijian'){
this.setData({
  'ruleForm.shangjiashijian' : obj[o],
})
ro.shangjiashijian = true;
continue;
}
if(o=='price'){
this.setData({
  'ruleForm.price' : obj[o],
})
ro.price = true;
continue;
}
if(o=='clicknum'){
this.setData({
  'ruleForm.clicknum' : obj[o],
})
ro.clicknum = true;
continue;
}
if(o=='clicktime'){
this.setData({
  'ruleForm.clicktime' : obj[o],
})
ro.clicktime = true;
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
        caipinfenleires.data.map((item, index) => {
        if (item == data.caipinfenlei) {
            this.setData({
                    caipinfenleiIndex: index,
                    caipinfenlei: item
            })
        }else if (this.data.caipinfenleiList.length == 1) {
            this.setData({
                    caipinfenleiIndex: 0,
                    caipinfenlei: v
            })
        }
    })




const url = wx.getStorageSync("baseURL") + "/"
const detailList = data
this.setData({
detailList,
     shangjiamingcheng: data.shangjiamingcheng,
     caipinmingcheng: data.caipinmingcheng,
        tupian:data?.tupian?.split(',')[0],
        tupianPath:baseURL+data?.tupian?.split(',')[0],
     shuliang: data.shuliang,
        shangjiashijian:utils.getCurrentDate("yMDhms"),
        price: '0',

        clicknum: '0',

        clicktime:utils.getCurrentDate("yMDhms"),

});
//ss读取
let c = this.data
this.setData({
});

}



// ss读取
let sessionReadArr=[]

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









},





























async caipinfenleiChange(e) {
    const selectedIndex = e.detail.value;
    let  caipinfenlei=this.data.caipinfenleiList[selectedIndex]
    this.setData({
            caipinfenleiIndex: selectedIndex,
            caipinfenlei
    });},








uploadtupian() {
wx.chooseImage({
count: 1,
sizeType: ['compressed'],
sourceType: ['album', 'camera'],
success: async (res) => {
    const tempFilePaths = res.tempFilePaths;
    // 本地临时图片的路径
    this.setData({
            tupianPath: tempFilePaths[0]
    })
    let _this = this;
    // 上传网络图片
    const baseURL = wx.getStorageSync('baseURL')
    wx.uploadFile({
        url: `${baseURL}/file/upload`,
        filePath: res.tempFilePaths[0],
        name: 'file',
        header: {
            'Token': wx.getStorageSync('token')
        },
        success: (uploadFileRes) => {
            let result = JSON.parse(uploadFileRes.data);
            // result.file是上传成功为网络图片的名称
            if (result.code == 0) {
                this.setData({
                        tupian: 'file/' + result.file
                })
            } else {
                wx.showToast({
                    title: result.msg,
                    icon: 'none',
                    duration: 2000
                });
            }
        }
    })

    this.setData({
        face: tempFilePaths[0]
    });

}
})
},
















onshangjiashijianTap(){
this.setData({
    showshangjiashijian: true,
})
},
shangjiashijianTap(e) {
this.setData({
    shangjiashijian: e.detail.data
})

},
























onclicktimeTap(){
this.setData({
    showclicktime: true,
})
},
clicktimeTap(e) {
this.setData({
    clicktime: e.detail.data
})

},






async submit() {
    let that = this
    var query = wx.createSelectorQuery();






if(this.data.shangjiashijian=="请选择上架时间"){
this.setData({
        shangjiashijian:""
})

}



if(this.data.clicktime=="请选择最近点击时间"){
this.setData({
        clicktime:""
})

}

    const baseURL = wx.getStorageSync('baseURL') + "/"
    const regex = new RegExp(baseURL, "g");
const obj={
    shangjiamingcheng: this.data. shangjiamingcheng,
    caipinmingcheng: this.data. caipinmingcheng,
    caipinfenlei: this.data. caipinfenlei,
        tupian:this.data.tupian?.replace(regex, ""),
    shuliang: this.data. shuliang,
    shangjiashijian: this.data. shangjiashijian,
    price: this.data. price,
}
const detailId= getApp().globalData.detailId
const tableName= `caipinxinxi`

//跨表计算判断
    var obj2;
    var  ruleForm=obj
    obj2 = ruleForm
    this.data.refid==""? ruleForm['refid']= getApp().globalData.detailId:""
    ruleForm['userid']=getApp().globalData.userInfo.id
    var userInfo=getApp().globalData.userInfo


const sessionReadArr=this.data.sessionReadArr
                            ruleForm['shangjiamingcheng']=this.data.shangjiamingcheng








                            ruleForm['caipinfenlei']=this.data.caipinfenlei
    if(this.data.caipinfenleiList[this.data.caipinfenleiIndex]==undefined ){
        wx.showToast({
            icon: "none",
            title: `菜品分类不能为空`,
        })
        return
    }












                            ruleForm['shangjiashijian']=this.data.shangjiashijian



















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
            let corssRes = await list(`caipinxinxi`, params)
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
await update(`caipinxinxi`, ruleForm)
}
else {
await add(`caipinxinxi`, ruleForm)
            }
        }


        }
        else {


//跨表计算
if (ruleForm.id) {
await update(`caipinxinxi`, ruleForm)
}
else {
await add(`caipinxinxi`, ruleForm)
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