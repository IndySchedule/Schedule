(function (global) {
    'use strict';

    // Generated from the official WCS high-school lunch PDF.
    // Run `npm run update-lunch` instead of editing monthly entries by hand.
    const OFFICIAL_MENU_URL = "https://www.wcs.edu/about-us/menus-nutrition";
    const SOURCE_DOCUMENT_URL = "https://docs.wcs.edu/pdf/food/January-2027-High-School-Lunch-Menu.pdf";
    const SOURCE_LABEL = 'WCS High School Lunch Menu';
    const SOURCE_HASH = "9f0f4994e6a90f66c3af8369d65a7f970848ef105a5e94bf0d0d934f6c956b56";
    const MENU_MONTH = "2027-01";
    const UPDATED_AT = "2026-12-18T19:22:33.000Z";
    const COVERAGE_START = "2026-12-01";
    const COVERAGE_END = "2027-01-29";
    const DAILY_OPTIONS = "A variety of sandwiches, signature salads, fresh fruits, side salads, vegetables, and beverages are also offered.";

    const MENUS = Object.freeze({
        "2026-12-01": Object.freeze(["Beef Soft or Hard Tacos","Chicken Soft or Hard Tacos","Refried Beans","Choice of Hot Vegetable"]),
        "2026-12-02": Object.freeze(["Chicken Tenders w/roll","Fish Sandwich","Au Gratin Potato’s","Choice of Hot Vegetable"]),
        "2026-12-03": Object.freeze(["Popcorn Chicken","Loaded Baked Potato","Au Gratin Potato’s","Choice of Hot Vegetable"]),
        "2026-12-04": Object.freeze(["Wings","Hot Dog","Oven Baked Fries","Choice of Hot Vegetable"]),
        "2026-12-07": Object.freeze(["Popcorn Chicken w/Roll","Mini Corndogs","Mac & Cheese","Choice of Hot Vegetable"]),
        "2026-12-08": Object.freeze(["Chicken Nuggets w/roll","BBQ Sandwich","Baked Beans","Choice of Hot Vegetable"]),
        "2026-12-09": Object.freeze(["Teriyaki Meatballs","Sweet & Sour Chicken","Veggie Eggroll","Fried Rice","Choice Of Hot Vegetable"]),
        "2026-12-10": Object.freeze(["Spaghetti & Meat Sauce","Loaded Baked Potato","Baked Apples","Choice of Hot Vegetable"]),
        "2026-12-11": Object.freeze(["Wings","Sloppy Joe Sandwich","Oven Baked Fries","Choice of Hot Vegetable"]),
        "2027-01-05": Object.freeze(["Beef Soft or Hard Tacos","Chicken Soft or Hard Tacos","Refried Beans","Choice of Hot Vegetable"]),
        "2027-01-06": Object.freeze(["Corndog","Chicken Nuggets w/roll","Oven Baked Fries","Choice of Hot Vegetable"]),
        "2027-01-07": Object.freeze(["Chicken Tenders w/roll","Fish Sandwich","Au Gratin Potato’s","Choice of Hot Vegetable"]),
        "2027-01-08": Object.freeze(["Wings","BBQ Chicken Sandwich","Oven Baked Fries","Choice of Hot Vegetable"]),
        "2027-01-11": Object.freeze(["Breaded Drumstick w/Roll","Mini Corndogs","Mac & Cheese","Choice of Hot Vegetable"]),
        "2027-01-12": Object.freeze(["Beef Nachos","Chicken Nachos","Rancho Beans","Choice of Hot Vegetable"]),
        "2027-01-13": Object.freeze(["Popcorn Chicken w/roll","Loaded Baked Potato","Au Gratin Potato’s","Choice of Hot Vegetable"]),
        "2027-01-14": Object.freeze(["Rattlesnake Pasta w/ Grilled Chicken","Chicken Parmesan Sandwich","Baked Apples","Choice of Hot Vegetable"]),
        "2027-01-15": Object.freeze(["Wings","Hot Dog","Oven Baked Fries","Choice of Hot Vegetable"]),
        "2027-01-19": Object.freeze(["Beef Soft or Hard Tacos","Chicken Soft or Hard Tacos","Refried Beans","Choice of Hot Vegetable"]),
        "2027-01-20": Object.freeze(["Teriyaki Meatballs","Sweet & Sour Chicken","Veggie Eggroll","Fried Rice","Choice Of Hot Vegetable"]),
        "2027-01-21": Object.freeze(["Popcorn Chicken w/roll","Meatball Sub","Au Gratin Potato’s","Choice of Hot Vegetable"]),
        "2027-01-22": Object.freeze(["Wings","Sloppy Joe Sandwich","Oven Baked Fries","Choice of Hot Vegetable"]),
        "2027-01-25": Object.freeze(["Chicken Nuggets w/roll","BBQ Sandwich","Baked Beans","Choice of Hot Vegetable"]),
        "2027-01-26": Object.freeze(["Beef or Chicken Walking Taco","Pizza Quesadilla w/Chicken","Spanish Rice","Choice of Hot Vegetable"]),
        "2027-01-27": Object.freeze(["Chicken Tenders w/Roll","Grilled Cheese Sandwich","Mashed Potatoes w/gravy","Choice of Hot Vegetable"]),
        "2027-01-28": Object.freeze(["Chicken Alfredo","Cheese Calzone","Baked Peaches","Choice of Hot Vegetable"]),
        "2027-01-29": Object.freeze(["Wings","Fish sticks","Oven Baked Fries","Choice of Hot Vegetable"])
    });

    function getMenu(dateKey) {
        const menu = MENUS[dateKey];
        return menu ? menu.slice() : null;
    }

    global.IndyLunchMenu = Object.freeze({
        schemaVersion: 1, ready: true, OFFICIAL_MENU_URL, SOURCE_DOCUMENT_URL, SOURCE_LABEL, SOURCE_HASH,
        MENU_MONTH, UPDATED_AT, COVERAGE_START, COVERAGE_END, DAILY_OPTIONS, MENUS, getMenu
    });
})(globalThis);
