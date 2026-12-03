const date = new Date()
const years = []
const months = []
const days = []
const YEARS_LIMIT = 2022

for (let i = 1990; i <= YEARS_LIMIT; i++) {
  years.push(i)
}

for (let i = 1; i <= 12; i++) {
  months.push(i)
}

for (let i = 1; i <= 31; i++) {
  days.push(i)
}

Page({
  data: {
    years: years,
    year: YEARS_LIMIT,
    months: months,
    month: 2,
    days: days,
    day: 2,
    value: [9999, 1, 1],
    bindpickstartCount: 0,
    bindpickendCount: 0,
  },
  bindChange: function (e) {
    const val = e.detail.value
    this.setData({
      year: this.data.years[val[0]],
      month: this.data.months[val[1]],
      day: this.data.days[val[2]]
    })
    console.log('bindChange:'+val)
  },
  bindpickstart:function(){
    // do something
    this.setData({
      bindpickstartCount: this.data.bindpickstartCount + 1
    });
    console.log('bindpickstart')
  },
  bindpickend:function(){
    // do something
    this.setData({
      bindpickendCount: this.data.bindpickendCount + 1
    });
    console.log('bindpickend')
  }
})