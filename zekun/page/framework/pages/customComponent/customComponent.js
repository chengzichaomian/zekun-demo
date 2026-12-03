var pageObject = {
  data: {
    detail: {
      list: [
        {
          name: '小A',
        },
        {
          name: '小B',
        },
        {
          name: '小C',
        },
        {
          name: '小D',
        },
      ],
      isDisplayCustomComponent: true,
    },
    count: 0,
  },
  setCount: function () {
    this.setData({
      count: this.data.count + 1,
    });
  },
  changeIf: function () {
    this.setData({
      isDisplayCustomComponent: !this.data.isDisplayCustomComponent,
    });
  },
};

Page(pageObject);
