Vue.component('do-tracking', {
    template: '#tpl-tracking',
    props: ['data', 'paketList', 'ekspedisiList'], // Terima list paket/ekspedisi untuk form add
    data() {
        return {
            keyword: '',
            searchResult: null,
            showForm: false,
            newDO: {
                nim: '', nama: '', ekspedisi: '', paket: '', tanggalKirim: '', status: 'Diproses'
            },
            selectedPaketDetail: null
        };
    },
    watch: {
        // Watcher 2: Pantau pilihan paket di form baru untuk auto-fill total harga/detail
        'newDO.paket': function(val) {
            this.selectedPaketDetail = this.paketList.find(p => p.kode === val);
        }
    },
    methods: {
        doSearch() {
            if (!this.keyword) {
                this.searchResult = null; return;
            }
            // Cari by ID (DO...) atau NIM
            this.searchResult = this.data.filter(d => 
                d.id.toLowerCase().includes(this.keyword.toLowerCase()) || 
                d.nim.includes(this.keyword)
            );
        },
        clearSearch() {
            this.keyword = '';
            this.searchResult = null;
        },
        saveDO() {
             // Generate ID Otomatis: DO2025-XXX
             const count = this.data.length + 1;
             const seq = String(count).padStart(3, '0');
             const newId = `DO2025-${seq}`;

             const payload = {
                 id: newId,
                 ...this.newDO,
                 total: this.selectedPaketDetail ? this.selectedPaketDetail.harga : 0,
                 perjalanan: [{ waktu: new Date().toLocaleString(), keterangan: 'Order Dibuat' }]
             };

             this.$emit('add-tracking', payload);
             this.showForm = false;
             this.newDO = { nim: '', nama: '', ekspedisi: '', paket: '', tanggalKirim: '', status: 'Diproses' }; // Reset
        }
    }
});