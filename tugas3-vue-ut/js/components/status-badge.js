Vue.component('status-badge', {
    template: '#tpl-badge',
    props: ['qty', 'safety'],
    computed: {
        statusClass() {
            if (this.qty === 0) return 'badge-danger';
            if (this.qty < this.safety) return 'badge-warning';
            return 'badge-safe';
        },
        statusLabel() {
            if (this.qty === 0) return 'Kosong (Urgent!)';
            if (this.qty < this.safety) return 'Menipis (Warning)';
            return 'Aman';
        }
    }
});