Component({
  behaviors: [],
  properties: {},
  data: {},
  lifetimes: {
    created() {},
    attached() {},
    moved() {},
    detached() {},
  },
  methods: {
    showModal(title, msg) {
      ma.showModal({
        title,
        content: JSON.stringify(msg),
        showCancel: false,
        editable: true,
      });
    },
    getSelector() {
      const query = ma.createSelectorQuery().in(this);
      query
        .select('#the-id')
        .fields({ rect: true, size: true }, (res) => {
          console.log('限定component', res);
          this.showModal('限定component', res);
        })
        .exec();
    },
    getMultiSelector() {
      const query = ma.createSelectorQuery();
      query
        .selectAll('#the-id,#the-id1')
        .boundingClientRect((res) => {
          // 多选择器
          console.log('多选择器', res);
          this.showModal('多选择器', res);
        })
        .exec();
    },
  },
});
