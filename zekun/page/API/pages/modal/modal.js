Page({
  data: {
    info: '',
    complete: '',
  },
  format(obj) {
    return (
      '{\n' +
      Object.keys(obj)
        .map(function (key) {
          return '  ' + key + ': ' + obj[key] + ',';
        })
        .join('\n') +
      '\n' +
      '}'
    );
  },
  modalSuccess: function () {
    ma.showModal({
      title: '提示',
      content: '这是一个模态弹窗',
      cancelText: '取消',
      cancelColor: '#000000',
      confirmText: '确认',
      success(res) {
        if (res.confirm) {
          this.setData({
            info: this.format(res),
          });
        } else if (res.cancel) {
          this.setData({
            info: this.format(res),
          });
        }
      },
      fail(err) {
        console.log(err);
        ma.showToast({
          title: '失败',
          icon: 'error',
          duration: 2000,
        });
      },
    });
  },
  showModalEditable: function () {
    ma.showModal({
      editable: true,
      title: '提示',
      content: 'editable为true',
      cancelText: '取消',
      cancelColor: '#000000',
      confirmText: '确认',
      success(res) {
        if (res.confirm) {
          this.setData({
            info: this.format(res),
          });
        } else if (res.cancel) {
          this.setData({
            info: this.format(res),
          });
        }
      },
      fail(err) {
        console.log(err);
        ma.showToast({
          title: '失败',
          icon: 'error',
          duration: 2000,
        });
      },
    });
  },
  showModal2: function () {
    const i18n = getI18nInstance()
    i18n.setLocale(
      'zh-CN'
    )
    ma.showModal({
      title: '提示',
      content: 'editable为true',
      cancelText: '取消',
      cancelColor: '#000000',
      confirmText: '超过四个字',
      success(res) {
        if (res.confirm) {
          console.log(res);
        } else if (res.cancel) {
          console.log(res);
        }
      },
      fail(err) {
        console.log(err);
        ma.showToast({
          title: '失败',
          icon: 'error',
          duration: 2000,
        });
      },
      complete() {
        i18n.setLocale(
          'en-US'
        )
      }
    });
  },
});
