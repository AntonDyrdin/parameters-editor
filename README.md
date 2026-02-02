## Как запустить
```bash
npm i && npm test && npm run dev
```


## Тесты
```bash
RERUN  src/App.test.tsx x17 

stdout | src/App.test.tsx > App > По клику getModel отображается актуальная модель


 ✓ src/App.test.tsx (4 tests) 108ms
   ✓ ParamEditor (3)
     ✓ отображает поля ввода для каждого параметра из params 60ms
     ✓ инициализирует значения из model.paramValues 9ms
     ✓ обновляет состояние после изменений и возвращает правильную модель 20ms
   ✓ App (1)
     ✓ По клику getModel отображается актуальная модель 17ms

 Test Files  1 passed (1)
      Tests  4 passed (4)
   Start at  09:27:41
   Duration  205ms
```