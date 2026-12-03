
Page({
  actionSheetTap: function () {
    ma.showActionSheet({
      alertText: 'alertText',
      itemList: ['item1', 'item2', 'item3'],
      success (res) {
        console.log(res.tapIndex)
        ma.showToast({
          title: `{tapIndex:${res.tapIndex}}`,
          icon: 'success',
          duration: 2000
        })
      },
      fail (err) {
        console.log(err);
        ma.showToast({
          title: '失败',
          icon: 'error',
          duration: 2000
        })
      }
    })
  },
  showActionSheetFail () {
    ma.showActionSheet({
      alertText: 'alertText',
      itemList: ['item1', 'item2', 'item3', 'item4', 'item5', 'item6', 'item7',],
      fail (err) {
        console.log(err);
        ma.showToast({
          title: '失败',
          icon: 'error',
          duration: 2000
        })
      }
    })
  }
})