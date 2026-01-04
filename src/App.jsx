import React from 'react'
import './App.css'
import {MyImage} from "./components/MyImage/MyImage.jsx";
import {MyTitle} from "./components/MyTitle/MyTitle.jsx";
import {MyText} from "./components/MyText/MyText.jsx";
import {MyIngredientList} from "./components/MyIngredientList/MyIngredientList.jsx";
import {MyHeader} from "./components/MyHeader/MyHeader.jsx";
import {MyFooter} from "./components/MyFooter/MyFooter.jsx";
import {MyCarousel} from "./components/Carousel/Carousel.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';
import ingredients_image from "./images/ingredients.jpg"
import step_2_image from "./images/step2.jpg"
import step_3_image from "./images/step3.jpg"
import step_4_image from "./images/step4.jpg"
import step_5_image from "./images/step5.jpg"
import step_6_image from "./images/step6.jpg"
import result_image from "./images/result.jpg"


function App() {

    const ingredients = [
        { name: "Яйца куриные", amount: "3 шт." },
        { name: "Болгарский перец", amount: "0.5 шт." },
        { name: "Помидор", amount: "1 шт." },
        { name: "Оливковое масло", amount: "" },
        { name: "Соль", amount: "по вкусу" },
        { name: "Перец черный", amount: "по вкусу" },
    ]

    return (
        <>
            <MyHeader title="Рецепт Шакшуки" text="Яичница с помидорами и болграским перцем (Шакшука) - как по мне очень вкусный и сытный завтрак, поджаренные овощи в куринных яйцах дают шикарный вкус и выделяют растительный жир, который можно промокнуть хлебом"/>
            <div className="content">
                <MyTitle
                    title="История блюда"
                />
                <MyText
                    text="Многие называют это блюдо Шакшука, происхождение блюда остается предметом разногласий. Существует различные точки зрения о ливийском, марокканском, тунисском, турецком, алжирском и йеменском происхождении. Помидоры и перец — ингредиенты Нового Света, которые стали повседневными только в более поздние века после Колумбова обмена."
                />
                <MyText
                    text="Блюдо попало в израильскую кухню вместе с еврейскими выходцами из стран Магриба (Марокко, Алжир, Ливия, Тунис, Мавритания) в 1950 годах, привезшими его в Израиль, однако популярным в меню оно стало только лишь в 1990-х годах. Вскоре шакшука обжилась, став, наравне с фалафелем и хумусом, любимым национальным блюдом. Его нынешняя популярность в Израиле во многом связана с Бино Габсо, сыном еврейских эмигрантов из Триполи, который в 1991 году унаследовал ресторан своего отца в Яффо и изменил его название на «Доктор Шакшука». С тех пор это блюдо стало популярным во всем мире, и этой тенденции, возможно, отчасти способствовала кулинарная книга 2012 года по иерусалимской кухне, написанная еврейским израильским шеф-поваром Йотамом Оттоленги и его палестинским деловым партнером Сами Тамими. Израильский кулинар Гил Ховав приписывает международную популярность таких блюд, как шакшука, книге Оттоленги и Тамими. Некоторые обвинили Израиль в культурной апроприации, от чего шеф-повар Михаил Соломонов отмахнулся: «Забавно, потому что это блюдо действительно появилось из ниоткуда. Сказать, что это блюдо присвоенное — будет не только неточно, но и просто лень. Настоящая причина того, что все в этом регионе готовят так, как они готовят, — это османы»."
                />
            </div>
            <div className="content">
                <MyTitle title="Ингредиенты" />
                <div className="ingredients_content">
                    <MyImage imagePath={ingredients_image} width={"500px"} height={"500px"} />
                    <MyIngredientList ingredients={ingredients} />
                </div>
            </div>
            <div className="content">
                <MyTitle
                    title="Этапы приготовления"
                />
                <MyCarousel steps={[
                    {
                        text: "Наливаем оливковое масло на сковородку, чтобы покрывало её дно и разогреваем его",
                    },
                    {
                        text: "Добавляем порезанный помидор и болгарский перец в сковородку, обжариваем 10 минут",
                        imagePath: step_2_image
                    },
                    {
                        text: "Разбиваем 3 яйца и заливаем к овощам",
                        imagePath: step_3_image
                    },
                    {
                        text: "Добавляем соль/перец по вкусу",
                        imagePath: step_4_image
                    },
                    {
                        text:  "Накрываем крышкой и ждем 5 минут",
                        imagePath: step_5_image
                    },
                    {
                        text: "Переворачиваем яйца и ждем еще 5 минут",
                        imagePath: step_6_image
                    },
                    {
                        text: "Выкладываем блюдо на тарелку. По желанию можно взять сыр и хлеб",
                        imagePath: result_image
                    },
                ]}/>
            </div>
            <MyFooter title="Приятного аппетита :)"></MyFooter>
        </>
    );
}

export default App