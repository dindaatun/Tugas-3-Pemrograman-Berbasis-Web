var app = new Vue({
    el: '#app',
    data: {
        tab: 'stok', // stok | tracking | order
        state: {
            upbjjList: [],
            kategoriList: [],
            pengirimanList: [],
            paket: [],
            stok: [],
            tracking: []
        }
    },
    created() {
        this.loadData();
    },
    methods: {
        async loadData() {
            const data = await api.fetchData();
            if (data) {
                this.state = data;
            }
        },
        handleSaveItem(item, isEdit) {
            if (isEdit) {
                // Update existing
                const index = this.state.stok.findIndex(i => i.kode === item.kode);
                if (index !== -1) {
                    // Vue.set untuk reaktivitas array jika diperlukan, 
                    // tapi splice biasanya cukup reactive
                    this.state.stok.splice(index, 1, item);
                }
            } else {
                // Add new
                this.state.stok.push(item);
            }
        },
        handleDeleteItem(kode) {
            this.state.stok = this.state.stok.filter(i => i.kode !== kode);
        },
        handleAddTracking(newItem) {
            this.state.tracking.push(newItem);
            alert("Data Tracking berhasil ditambahkan dengan ID: " + newItem.id);
        }
    }
});