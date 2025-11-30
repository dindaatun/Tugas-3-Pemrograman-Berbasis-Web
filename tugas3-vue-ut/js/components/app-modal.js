Vue.component('app-modal', {
    template: '#tpl-modal',
    props: ['show'],
    methods: {
        close() {
            this.$emit('close');
        }
    }
});