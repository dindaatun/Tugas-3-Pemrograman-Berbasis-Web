Vue.component('order-form', {
    template: '#tpl-order',
    props: ['paketList', 'ekspedisiList'],
    data() {
        return {
            order: {
                nim: '',
                paket: '',
                ekspedisi: ''
            },
            detailPaket: null
        };
    },
    watch: {
        'order.paket': function(val) {
            this.detailPaket = this.paketList.find(p => p.kode === val);
        }
    },
    methods: {
        submitOrder() {
            alert(`Pesanan ${this.order.paket} untuk NIM ${this.order.nim} berhasil disimpan!`);
            // Reset
            this.order = { nim: '', paket: '', ekspedisi: '' };
            this.detailPaket = null;
        }
    }
});