Vue.component('ba-stock-table', {
    template: '#tpl-stock',
    props: ['items', 'upbjjList', 'kategoriList'],
    data() {
        return {
            search: '',           // Variabel pencarian
            filterUpbjj: '',
            filterKategori: '',
            filterStockStatus: false, 
            sortKey: 'judul',
            reverse: false,
            // Form Data
            showModal: false,
            isEdit: false,
            form: { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: 0, qty: 0, safety: 0, catatanHTML: '' }
        };
    },
    computed: {
        filteredItems() {
            // 1. Ambil data awal
            let result = this.items;

            // 2. LOGIKA PENCARIAN (INI YANG SEBELUMNYA HILANG)
            if (this.search) {
                const keyword = this.search.toLowerCase();
                result = result.filter(item => 
                    item.judul.toLowerCase().includes(keyword) || 
                    item.kode.toLowerCase().includes(keyword)
                );
            }

            // 3. Filter UPBJJ
            if (this.filterUpbjj) {
                result = result.filter(i => i.upbjj === this.filterUpbjj);
            }
            
            // 4. Filter Kategori (Dependent)
            if (this.filterKategori) {
                result = result.filter(i => i.kategori === this.filterKategori);
            }
            
            // 5. Filter Reorder (Stok < Safety or Stok == 0)
            if (this.filterStockStatus) {
                result = result.filter(i => i.qty < i.safety || i.qty === 0);
            }

            // 6. Sorting
            return result.sort((a, b) => {
                let modifier = this.reverse ? -1 : 1;
                // Handle case-insensitive sorting for strings
                let valA = (typeof a[this.sortKey] === 'string') ? a[this.sortKey].toLowerCase() : a[this.sortKey];
                let valB = (typeof b[this.sortKey] === 'string') ? b[this.sortKey].toLowerCase() : b[this.sortKey];

                if (valA < valB) return -1 * modifier;
                if (valA > valB) return 1 * modifier;
                return 0;
            });
        }
    },
    watch: {
        filterUpbjj(val) {
            if (val === '') this.filterKategori = '';
        }
    },
    methods: {
        sortBy(key) {
            this.reverse = (this.sortKey === key) ? !this.reverse : false;
            this.sortKey = key;
        },
        resetFilter() {
            this.search = ''; // Reset pencarian juga
            this.filterUpbjj = '';
            this.filterKategori = '';
            this.filterStockStatus = false;
        },
        openAddModal() {
            this.isEdit = false;
            this.form = { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: 0, qty: 0, safety: 0, catatanHTML: '' };
            this.showModal = true;
        },
        editItem(item) {
            this.isEdit = true;
            this.form = { ...item }; 
            this.showModal = true;
        },
        saveItem() {
            if(!this.form.kode || !this.form.judul) {
                alert("Kode dan Judul wajib diisi!");
                return;
            }
            this.$emit('save-item', { ...this.form }, this.isEdit);
            this.showModal = false;
        },
        deleteItem(kode) {
            if(confirm('Yakin ingin menghapus data ini?')) {
                this.$emit('delete-item', kode);
            }
        },
        formatCurrency(value) {
            return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(value);
        }
    }
});