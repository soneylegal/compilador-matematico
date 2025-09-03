declare module '*.ne' {
  import { CompiledRules } from 'nearley';
  const rules: CompiledRules;
  export default rules;
}
