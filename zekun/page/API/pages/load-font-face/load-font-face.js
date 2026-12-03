const getStyles = () =>
  ['normal', 'italic', 'oblique'].map((value) => ({
    value,
    checked: value === 'normal'
  }))
const getWeights = () =>
  ['normal', 'bold', 100, 200, 300, 400, 500, 600, 700, 800, 900].map((value) => ({
    value,
    checked: value === 'normal'
  }))
const getVariants = () =>
  ['normal', 'small-caps', 'inherit'].map((value) => ({
    value,
    checked: value === 'normal'
  }))
Page({
  data: {
    sampleText: `Zekun开发了自己的组件库以满足开发者更加丰富、个性化的应用场景。

    使用前，请确保阅读并理解了自定义组件介绍。
    
    Zekun develops its own component library to meet developers' richer and personalized application scenarios.

    Before using this document, ensure that you have read and understood the Introduction to Customized Components.`,
    info: '{}',
    source: 'https://assets.example.com/media/DarumadropOne-Regular.ttf',
    global: true,
    family: 'Darumadrop',
    displayFamily: 'Darumadrop',
    style: 'normal',
    weight: 'normal',
    variant: 'normal',
    style: 'normal',
    weight: 'normal',
    variant: 'normal',
    fontStyles: getStyles(),
    fontWeights: getWeights(),
    fontVariants: getVariants(),
    disPlayStyle: 'normal',
    disPlayWeight: 'normal',
    disPlayVariant: 'normal',
    disPlayFontStyles: getStyles(),
    disPlayFontWeights: getWeights(),
    disPlayFontVariants: getVariants()
  },
  isGlobalChange(e) {
    this.data.global = e.detail.value
  },
  disPlayFontStyleChange(e) {
    const disPlayStyle = e.detail.value
    const disPlayFontStyles = this.data.disPlayFontStyles
    for (let i = 0, len = disPlayFontStyles.length; i < len; ++i) {
      disPlayFontStyles[i].checked = disPlayFontStyles[i].value == disPlayStyle
    }
    this.setData({
      disPlayStyle,
      disPlayFontStyles
    })
  },
  disPlayFontWeightChange(e) {
    const disPlayWeight = e.detail.value
    const disPlayFontWeights = this.data.disPlayFontWeights
    for (let i = 0, len = disPlayFontWeights.length; i < len; ++i) {
      disPlayFontWeights[i].checked = disPlayFontWeights[i].value == disPlayWeight
    }
    this.setData({
      disPlayWeight,
      disPlayFontWeights
    })
  },
  disPlayFontVariantsChange(e) {
    const disPlayVariant = e.detail.value
    const disPlayFontVariants = this.data.disPlayFontVariants
    for (let i = 0, len = disPlayFontVariants.length; i < len; ++i) {
      disPlayFontVariants[i].checked = disPlayFontVariants[i].value == disPlayVariant
    }
    this.setData({
      disPlayVariant,
      disPlayFontVariants
    })
  },
  loadFontFace: function () {
    const { global, family, source, style, weight, variant } = this.data
    ma.loadFontFace({
      global,
      family,
      source,
      desc: {
        style, 
        weight, 
        variant
      },
      success: (res) => {
        console.log({ res })
        this.setData({
          info: res
        })
        ma.showModal({
          title: '设置成功',
          content: res.status
        })
      },
      fail: (err) => {
        console.log({ err })
        this.setData({
          info: err
        })
        ma.showModal({
          title: '设置失败',
          content: err.status
        })
      },
      complete: (res) => {
        console.log({ res })
        this.setData({
          info: res
        })
        ma.showModal({
          title: '设置完成',
          content: res.status
        })
      }
    })
  }
})
