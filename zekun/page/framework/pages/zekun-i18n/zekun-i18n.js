const i18n = getI18nInstance();

let localChangeEvent = null;
Page({
  data: {
    value: 'sample2',
    value2: {
      obj: {
        nested: {
          value: 'Catch you!',
        },
      },
    },
    array: [],
    index: 0,
    language: '',
  },
  onLoad: function () {
    localChangeEvent = i18n.onLocaleChange((locale) => {
      ma.setNavigationBarTitle({
        title: i18n.t('window.title'),
      });
    });
    console.log('test deep nest message:' + i18n.t('nested2', this.data.value2));
    this.updatePicker();
  },
  onReady: function () {
    ma.setNavigationBarTitle({
      title: i18n.t('window.title'),
    });
  },
  changeLanguage: function () {
    i18n.setLocale(this.data.language);
  },
  showModal: function (params) {
    ma.showModal({
      title: '提示',
      content: '这是一个模态弹窗',
    });
  },
  toggleLocale: function () {
    const currentLocale = i18n.getLocale();
    let newLocale;

    // 切换语言逻辑
    if (currentLocale === 'zh-CN') {
        newLocale = 'en-US';
    } else if (currentLocale === 'en-US') {
        newLocale = 'ur';
    } else if (currentLocale === 'ur') {
        newLocale = 'ar';
    } else {
        newLocale = 'zh-CN';
    }

    i18n.setLocale(newLocale);

    // 更新国际化资源
    if (newLocale === 'zh-CN') {
        i18n.mergeLocaleMessage('zh-CN', { toggle: '切换语言  ooo' });
    } else if (newLocale === 'en-US') {
        i18n.mergeLocaleMessage('en-US', { toggle: 'Switch Language  ooo' });
    } else if (newLocale === 'ur') {
        i18n.mergeLocaleMessage('ur', { toggle: 'زبان تبدیل کریں  ooo' });
    } else if (newLocale === 'ar') {
        i18n.mergeLocaleMessage('ar', { toggle: 'تبديل اللغة  ooo' });
    }
    this.updatePicker();
    console.log(this.data.array[this.data.index]);
  },
  nativate() {
    ma.navigateTo({
      url: '/page/framework/pages/zekun-sub-i18n/zekun-sub-i18n',
    });
  },
  cancel: () => {
    localChangeEvent.off();
  },
  bindPickerChange(e) {
    console.log('picker发送选择改变，携带值为', e.detail.value);
    this.setData({
      index: e.detail.value,
    });
  },
  updatePicker() {
    i18n.getLocale() === 'zh-CN'
      ? this.setData({
          array: [
            i18n.t('selectTestNest', { mood: 'good', how: '好' }),
            i18n.t('selectTestNest', { mood: 'sad', how: '不好' }),
            i18n.t('selectTestNest'),
          ],
        })
      : this.setData({
          array: [
            i18n.t('selectTestNest', { mood: 'good', how: 'Awesome' }),
            i18n.t('selectTestNest', { mood: 'sad', how: 'Unhappy' }),
            i18n.t('selectTestNest'),
          ],
        });
  },
});
