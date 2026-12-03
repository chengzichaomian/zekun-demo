const i18n = getI18nInstance()

Page({

  data: {
    list: [
      {
        id: "view",
        name: "视图容器",
        open: false,
        pages: [
          {
            name: "view",
            id: "viewPage"
          },
          {
            name: "scroll-view",
            id: "scrollViewPage"
          },
          {
            name: "cover-view",
            id: "coverViewPage"
          },
          {
            name: "cover-image",
            id: "coverImagePage",
          },
          {
            name: "swiper",
            id: "swiperPage"
          }
        ],
      },
      {
        id: "content",
        name: "基础内容",
        open: false,
        pages: [
          {
            name: "text",
            id: "textPage"
          },
          {
            name: "icon",
            id: "iconPage"
          },
          {
            name: "rich-text",
            id: "richTextPage"
          },
          {
            name: "progress",
            id: "progressPage",
          }
        ],
      },
      {
        id: "form",
        name: "表单组件",
        open: false,
        pages: [
          {
            name: "button",
            id: "buttonPage"
          },
          {
            name: "checkbox",
            id: "Page"
          },
          {
            name: "form",
            id: "formPage"
          },
          {
            name: "input",
            id: "inputPage"
          },
          {
            name: "label",
            id: "labelPage"
          },
          {
            name: "picker",
            id: "pickerPage"
          },
          {
            name: "picker-view",
            id: "pickerViewPage"
          },
          {
            name: "radio",
            id: "radioPage"
          },
          {
            name: "slider",
            id: "sliderPage"
          },
          {
            name: "switch",
            id: "switchPage"
          },
          {
            name: "textarea",
            id: "textareaPage"
          }
        ],
      },
      {
        id: 'nav',
        name: '导航',
        open: false,
        pages: [
          {
            name: "navigator",
            id: "navigatorPage"
          }
        ]
      },
      {
        id: "map",
        name: "地图",
        open: false,
        pages: [
          {
            name: "map",
            id: "mapPage"
          }
        ],
      },
      {
        id: "media",
        name: "媒体组件",
        open: false,
        pages: [
          {
            name: "image",
            id: "imagePage"
          },
          {
            name: "audio",
            id: "audioPage"
          },
          {
            name: "video",
            id: "videoPage"
          },
          {
            name: "camera",
            id: "cameraPage"
          }
        ],
      },
      {
        id: "open-capability",
        name: "开放能力",
        open: false,
        pages: [
          {
            name: "web-view",
            id: "webViewPage"
          }
        ],
      },
      {
        id: "page-meta",
        name: "页面属性配置节点",
        open: false,
        pages: [
          {
            name: "page-meta",
            id: "pageMeta"
          }
        ],
      }
    ],
  },
  onShow:function () {
    ma.setTabBarItem({
      index: 0,
      text: i18n.t('component')
    })
    ma.setTabBarItem({
      index: 1,
      text: i18n.t('ui')
    })
    ma.setTabBarItem({
      index: 2,
      text: i18n.t('api')
    })
    ma.setTabBarItem({
      index: 3,
      text: i18n.t('framework')
    })
  },
  kindToggle: function (e) {
    var id = e.currentTarget.id,
      list = this.data.list;
    for (var i = 0, len = list.length; i < len; ++i) {
      if (list[i].id == id) {
        list[i].open = !list[i].open;
      } else {
        list[i].open = false;
      }
    }
    this.setData({
      list: list,
    });
  },
});
