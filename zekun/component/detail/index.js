const i18n = getI18nInstance();
Component({
  properties: {
    detail: {
      type: Object,
      value: {},
    },
  },
  data: {
    count: 0,
  },
  methods: {
    addCount: function () {
      this.setData({
        count: this.data.count + 2,
      });
    },
  },
});
