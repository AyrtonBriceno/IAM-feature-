<script setup lang="ts">

/**
 * If either the first name or last name is missing, it greets as "Anonymous Developer".
 * If either the firts name or last name is provided, it uses the Developer entity to generate the full name and greets accordingly.
 */
  import {computed} from "vue";
  import {Developer} from "../../domain/model/developer.entity.js";

  const props = defineProps(['firstName', 'lastName']);
/**
 * greeting - A computed property that generate a greeting message.
 * If either the first name or las name is
 * @type {computed}
 */
const greeting = computed(() => {
    if (!props.firstName?.trim() || !props.lastName?.trim())
      return 'Hello Anonymous Developer';
    const developer = new Developer(props.firstName, props.lastName);
    return `Congrats ${developer.fullName}! You are a Vue.js Developer!`;
  })
</script>

<template>
  <p>{{greeting}}</p>
</template>

<style scoped>

</style>