Page({
  data: {
   
    checkedScopes: [],
    // 用来展示api的执行结果
    apiTimeStamp: new Date().toLocaleDateString(),
    apiResult: ''
  },
  onReady() {
    // 设置状态
    this.setData({
      apiResult: this._formatData({
        apiStatus: 'not-executed'
      })
    });
  },
  startParent() {
        console.log('enter Parent');
        // ma.callNativeAPI('startH5Parent', { }, result => {
        //   console.log('enter callNativeAPI');
        //   console.log(result);
        // });
        ma.startH5Parent({
        })
        console.log('exit Parent');
      },
  startSon() {
        console.log('enter Son');
        // ma.callNativeAPI('startH5Son', { }, result => {
        //   console.log('enter callNativeAPI');
        //   console.log(result);
        // });
        ma.startH5Son({
        })
        console.log('exit Son');
      },
  startGrandSon() {
        console.log('enter GrandSon');
        // ma.callNativeAPI('startH5GrandSon', { }, result => {
        //   console.log('enter callNativeAPI');
        //   console.log(result);
        // });
        ma.startH5GrandSon({
        })
        console.log('exit GrandSon');
      },
      checkPermissionAuth_ios() {
        ma.checkPermissionAuth({
          success(res) {
            
            ma.showModal({
              title: JSON.stringify(res)
            })
          },
          fail(res) {
            ma.showModal({
              title: JSON.stringify(res)
            })
            
          }
        })
       
  },
  // 非api相关的逻辑
  _checkboxChange(e) {
    let items = this.data.items;
    let values = e.detail.value;
    for (let i = 0, lenI = items.length; i < lenI; ++i) {
      items[i].checked = false;

      for (let j = 0, len = values.length; j < len; ++j) {
        if (items[i].value == values[j]) {
          items[i].checked = true;
          break;
        }
      }
    }
    let checkedScopes = items.filter((item) => item.checked).map((item) => item.value);
    this.setData({
      items,
      checkedScopes
    });
  },
  _formatData(data) {
    return JSON.stringify(data, null, 2);
  },
  _updateApiResult(apiName, apiStatus, result) {
    this.setData({
      apiResult: this._formatData({
        apiName,
        apiStatus,
        result
      })
    });
  }
});
