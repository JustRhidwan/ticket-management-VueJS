<script setup>
</script>

<template>
    <header class="layout-header">
      <slot name="header">
        <!-- Default header content -->
        
      </slot>
    </header>
    <main class="layout-content">
      <slot>
        <!-- Default main content -->
        <p>This is the main content area.</p>
      </slot>
    </main>
    <footer class="layout-footer">
      
        <!-- Default footer content -->
       
      
    </footer>
</template>

<script>
export default {
  name: "Layout",
};
</script>

<style scoped>
.layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.layout-header,
.layout-footer {
  background-color: #f8f9fa;
  padding: 1rem;
  text-align: center;
}

.layout-content {
  flex: 1;
  padding: 1rem;
}
</style>