Page({
  data: {
    result: '',
  },
  popLoading: function () {
    ma.showLoading({
      title: 'loading',
      success(res) {
        console.log(res.errMsg);
      },
      fail(res) {
        console.log(res.errMsg);
      },
      complete(res) {
        console.log('完成');
      },
    }),
      setTimeout(() => {
        ma.hideLoading({
          success(res) {
            console.log(res.errMsg);
            this.setData({
              result: res.errMsg,
            });
          },
        });
      }, 3000);
  },
});
