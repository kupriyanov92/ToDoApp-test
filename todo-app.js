(function() {
    
    //создаем и возвращаем заголовок приложения
    function createAppTitle(title) {
        let appTitle = document.createElement('h2');
        appTitle.classList.add('todo-app__title');
        appTitle.innerHTML = title;
        return appTitle;
    }

    //создаем и возвращаем форму для создания дела
    function createTodoItemForm() {
        let form = document.createElement('form');
        let input = document.createElement('input');
        let buttonWrapper = document.createElement('div');
        let button = document.createElement('button');

        form.classList.add('input-group', 'mb-3');
        input.classList.add('form-control');
        input.placeholder = 'Введите название дела';
        buttonWrapper.classList.add('input-group-append');
        button.classList.add('btn', 'btn-primary');
        
        button.disabled = true;
        input.addEventListener('input', function(){
            if (input.value !== '') {
                button.disabled = false
            }
            else {
                button.dataset = true
            }
        })

        button.textContent = 'Добавить дело';

        buttonWrapper.append(button);
        form.append(input);
        form.append(buttonWrapper);

        return {
            form,
            input,
            button,
        };
    }

    //создаем и возвращаем список элементов
    function createTodoList() {
        let list = document.createElement('ul');
        list.classList.add('list-group');
        return list;
    }

    // создаем и возвращаем название дела
    function createTodoItem (name, id, keyowner, arrDo) {
        //console.log('$$$$$', name);
        let saveLSt = null;
        let item = document.createElement('li');
        //кнопки помещает в элемент который красиво покажет их в одной группе
        let buttonGroup = document.createElement('div');
        let doneButton = document.createElement('button');
        let deleteButton = document.createElement('button');

        //устанавливаем стили для элементов списка а также для размещения кнопок
        //в его правой части с пмощью flex
        item.classList.add('list-group-item', 'd-flex', 'justify-content-between', 'align-items-center');
        item.setAttribute('id', id);
        item.textContent = name.name;

        buttonGroup.classList.add('btn-group', 'btn-group-sm');
        doneButton.classList.add('btn','btn-success');
        doneButton.textContent = 'Готово';
        deleteButton.classList.add('btn','btn-danger');
        deleteButton.textContent = 'Удалить';

        //вкладываем кнопки в отдельный элемент что бы они объединились в один блок
        buttonGroup.append(doneButton);
        buttonGroup.append(deleteButton);
        item.append(buttonGroup);
       
        //Приложению нужен доступ к самому элементу и кнопкам что бы обрабатывать события нажатия
        return {
            item,
            doneButton,
            deleteButton,
        }        
    }

    //функция сохранения дел в localStorage
    function saveToLocalStorage (keyLocalStorage, arrDo) {
        // let define = document.querySelector('.todo-app__title');
        // console.log(define);
        //console.log('^^^^^^',keyLocalStorage, JSON.stringify(arrDo));
        let DataFromLocalStorage = getToLocalStorage(keyLocalStorage);
        //console.log('DataFromLocalStorage ',DataFromLocalStorage);
        if (DataFromLocalStorage !== null) {
            console.log ('dlina dannuh=', DataFromLocalStorage.length ); 
            console.log('&&&',arrDo);
            arrDo = assignId (arrDo, DataFromLocalStorage, DataFromLocalStorage.length);       
        }
        
        localStorage.setItem(keyLocalStorage, JSON.stringify(arrDo));
    }

    //функция извлечения данных из localstorage
    function getToLocalStorage (keyget) {
        //console.log('Вызвали',keyget);
        return JSON.parse(localStorage.getItem(keyget));
    }

    function createTodoApp(container, title = 'Список дел', keyowner) {
        
        let todoAppTitle = createAppTitle(title);
        let todoItemForm = createTodoItemForm();
        let todoList = createTodoList();

        container.append(todoAppTitle);
        container.append(todoItemForm.form);
        container.append(todoList);

        let count = 0;
        let arrayDo = [];         
        //браузер создает событе submit на форме по нажатию на Enter или кнопку создания дела
        todoItemForm.form.addEventListener('submit', function(e) {
            //эта строчка необходима что бы предотвратить стандартное действие браузера
            //в данном случае мы не хотим что бы страница перезагружалась при отправке формы
            e.preventDefault();

            //игнорируем создание элемента если пользоватль не ввел в поле 
            if (!todoItemForm.input.value) {
                return;
            }

            let objectDo = {
                name: todoItemForm.input.value,
                done: false
            }





            count ++;
            arrayDo =  CreatingArrayDo(count, todoItemForm.input.value, false);
            
            function CreatingArrayDo (count, nameDo, doneDo) {
                
                arrayDo.push({id:count, name:nameDo, done:doneDo});
                //let todoItem = createTodoItem(todoItemForm.input.value);
                return arrayDo;
            }
            
            
            
            
            
            
            const iterator = arrayDo.entries()
            let idElem=null;
            for (const item of iterator) {
               idElem = item[1].id;
            }
            //console.log('++++++++', arrayDo.entries());
            
            
            let todoItem = createTodoItem(objectDo, idElem, keyowner, arrayDo);
            //console.log(']]]]]]]]]]]]]]]]]]]]]',todoItem);
            //добавляем обработчик событи на кнопки
            todoItem.doneButton.addEventListener('click', function(){
                todoItem.item.classList.toggle('list-group-item-success')
                 
                arrayDo[todoItem.item.getAttribute('id')-1].done = !(arrayDo[todoItem.item.getAttribute('id')-1].done);
                console.log('2=', arrayDo);
                saveLSt = saveToLocalStorage(keyowner, arrayDo);
            });
            
            todoItem.deleteButton.addEventListener('click', function(keyowner) {
                
                if (confirm(' Вы уверены?')) {
                    todoItem.item.remove();
                }   
                
                //console.log(todoItem.item.getAttribute('id'));
                delete arrayDo[todoItem.item.getAttribute('id')-1];
                //console.log(arrayDo);

                console.log('1=', arrayDo);
                saveLSt = saveToLocalStorage(keyowner, arrayDo);
            });
            // создаем и добавляем в список нвое дело с названием из поля для ввода
            todoList.append(todoItem.item);

            //обнуляем значение в поле что бы не пришлось стирать его в ручную
            todoItemForm.input.value = '';
            todoItemForm.button.disabled = true;  
            

            console.log('1=', arrayDo);
            saveLSt = saveToLocalStorage(keyowner, arrayDo);
        })


        let DoesLocalStorage = getToLocalStorage(keyowner);
        
        if (DoesLocalStorage !== null)
        {
            //console.log(typeof(DoesLocalStorage));
            for (let key in DoesLocalStorage){
                //console.log(DoesLocalStorage[key].name);
                todoItem = createTodoItem (DoesLocalStorage[key], DoesLocalStorage[key].id, keyowner, []);
                console.log(todoItem);
                todoList.append(todoItem.item);
            }

        }
    }

    function assignId (dataForInput, obj, lastPosition ) {
        
        if (obj !== null) {
            // console.log('%%%',dataForInput);
            // console.log('dataForInput=',dataForInput[length+1]);
            // console.log('dlina=',dataForInput.length);
            // console.log('dataForInput=',dataForInput[dataForInput.length-1].id);
            // console.log('obj=',obj[obj.length-1].id,'dlina',obj.length);
            dataForInput[dataForInput.length-1].id = obj[obj.length-1].id +1;
            // console.log('lastchanged=',dataForInput);

            obj.push(dataForInput[dataForInput.length-1]);
            //obj[lastPosition].push(dataForInput[length-1]);
        }
        else {
            obj = dataForInput;
        }
        return obj;
    }

    window.createTodoApp = createTodoApp;

    
    

    //  document.addEventListener('DOMContentLoaded', function() {
    //      createTodoApp(document.getElementById('todo-app'), 'Мои дела');
    //      createTodoApp(document.getElementById('todo-app'),'Дела для мамы');
    //      createTodoApp(document.getElementById('todo-app'),'Дела для папы');
    //  })
})();