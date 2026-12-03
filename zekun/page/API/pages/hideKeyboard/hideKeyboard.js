Page({

  data: {
    autoHideTimer: null
  },

  setAutoHide() {
    this.data.autoHideTimer = setTimeout(() => {
      console.log('hide keyboard')
      ma.hideKeyboard({
        success: () => {
          ma.showToast({
            title: '隐藏键盘成功',
            icon: 'success',
            duration: 2000
          })
        }
      });
      this.data.autoHideTimer = null;
    }, 5000);
  },

  unsetAutoHide() {
    clearTimeout(this.data.autoHideTimer);
    this.data.autoHideTimer = null
  },

});
