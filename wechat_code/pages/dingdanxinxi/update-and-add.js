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

    dingdanbianhao:"",
    shangjiamingcheng:"",
        caipinfenleiList:"${column.customize}".split(','),
        caipinfenleiIndex:null,
    tupian:"",
    caipinmingcheng:"",
    shuliang:"",
    jiage:"",
    xiadanshijian:"请选择时间",
showxiadanshijian:false,
    yonghuzhanghao:"",
    yonghuxingming:"",
zhuangtai: '已接单',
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
const caipinfenleires = await option('caipinfenlei/caipinfenlei')
        caipinfenleires.data.unshift('请选择菜品分类')
this.setData({
        caipinfenleiList: caipinfenleires.data
})
this.setData({
        zhuangtaiList:  "已接单,未接单".split(',')
})



let  ro=this.data.ro
if(options?.cross){
var obj = wx.getStorageSync('crossObj');
for (var o in obj){
if(o=='dingdanbianhao'){
this.setData({
  'ruleForm.dingdanbianhao' : obj[o],
})
ro.dingdanbianhao = true;
continue;
}
if(o=='shangjiamingcheng'){
this.setData({
  'ruleForm.shangjiamingcheng' : obj[o],
})
ro.shangjiamingcheng = true;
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
if(o=='caipinmingcheng'){
this.setData({
  'ruleForm.caipinmingcheng' : obj[o],
})
ro.caipinmingcheng = true;
continue;
}
if(o=='shuliang'){
this.setData({
  'ruleForm.shuliang' : obj[o],
})
ro.shuliang = true;
continue;
}
if(o=='jiage'){
this.setData({
  'ruleForm.jiage' : obj[o],
})
ro.jiage = true;
continue;
}
if(o=='xiadanshijian'){
this.setData({
  'ruleForm.xiadanshijian' : obj[o],
})
ro.xiadanshijian = true;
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
if(o=='zhuangtai'){
this.setData({
  'ruleForm.zhuangtai' : obj[o],
})
ro.zhuangtai = true;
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


const  def_11=  "已接单"  ;
    this.data.zhuangtaiList.map((v, index) => {
        if (v == data.zhuangtai|| (v == def_11 && def_11 !=null)) {
            this.setData({
                    zhuangtaiIndex: index,
                    zhuangtai: v
            })
        }else if (this.data.zhuangtaiList.length == 1) {
            this.setData({
                    zhuangtaiIndex: 0,
                    zhuangtai: v,
                    zhuangtaiList:[def_11]
            })
        }
    })




const url = wx.getStorageSync("baseURL") + "/"
const detailList = data
this.setData({
detailList,
       'ro.dingdanbianhao':true,
        dingdanbianhao: this.getUUID(),
     shangjiamingcheng: data.shangjiamingcheng,
        tupian:data?.tupian?.split(',')[0],
        tupianPath:baseURL+data?.tupian?.split(',')[0],
     caipinmingcheng: data.caipinmingcheng,
     shuliang: data.shuliang,
     jiage: data.jiage,
        xiadanshijian:utils.getCurrentDate("yMDhms"),
     yonghuzhanghao: data.yonghuzhanghao,
     yonghuxingming: data.yonghuxingming,
     dizhi: data.dizhi,
        ispay: '未支付',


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
ro.zhuangtai=true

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
        xiadanshijian:utils.getCurrentDate("yMDhms")
})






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
































onxiadanshijianTap(){
this.setData({
    showxiadanshijian: true,
})
},
xiadanshijianTap(e) {
this.setData({
    xiadanshijian: e.detail.data
})

},
























async zhuangtaiChange(e) {
    const selectedIndex = e.detail.value;
    let  zhuangtai=this.data.zhuangtaiList[selectedIndex]
    this.setData({
            zhuangtaiIndex: selectedIndex,
            zhuangtai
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








if(this.data.xiadanshijian=="请选择下单时间"){
this.setData({
        xiadanshijian:""
})

}






    const baseURL = wx.getStorageSync('baseURL') + "/"
    const regex = new RegExp(baseURL, "g");
const obj={
    dingdanbianhao: this.data. dingdanbianhao,
    shangjiamingcheng: this.data. shangjiamingcheng,
    caipinfenlei: this.data. caipinfenlei,
        tupian:this.data.tupian?.replace(regex, ""),
    caipinmingcheng: this.data. caipinmingcheng,
    shuliang: this.data. shuliang,
    jiage: this.data. jiage,
    xiadanshijian: this.data. xiadanshijian,
    yonghuzhanghao: this.data. yonghuzhanghao,
    yonghuxingming: this.data. yonghuxingming,
    zhuangtai: this.data. zhuangtai,
    ispay: this.data. ispay,
    dizhi:this.data. dizhi,
}
const detailId= getApp().globalData.detailId
const tableName= `dingdanxinxi`

//跨表计算判断
    var obj2;
    var  ruleForm=obj
    obj2 = ruleForm
    this.data.refid==""? ruleForm['refid']= getApp().globalData.detailId:""
    ruleForm['userid']=getApp().globalData.userInfo.id
    var userInfo=getApp().globalData.userInfo


const sessionReadArr=this.data.sessionReadArr








    if(this.data.caipinfenleiList[this.data.caipinfenleiIndex]==undefined ){
        wx.showToast({
            icon: "none",
            title: `菜品分类不能为空`,
        })
        return
    }












                            ruleForm['shuliang']=this.data.shuliang




                            ruleForm['jiage']=this.data.jiage




                            ruleForm['xiadanshijian']=this.data.xiadanshijian




                            ruleForm['yonghuzhanghao']=this.data.yonghuzhanghao




                            ruleForm['yonghuxingming']=this.data.yonghuxingming




    if(this.data.zhuangtaiList[this.data.zhuangtaiIndex]==undefined ){
        wx.showToast({
            icon: "none",
            title: `状态不能为空`,
        })
        return
    }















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
            let corssRes = await list(`dingdanxinxi`, params)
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
await update(`dingdanxinxi`, ruleForm)
}
else {
await add(`dingdanxinxi`, ruleForm)
            }
        }


        }
        else {


//跨表计算
if (ruleForm.id) {
await update(`dingdanxinxi`, ruleForm)
}
else {
await add(`dingdanxinxi`, ruleForm)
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