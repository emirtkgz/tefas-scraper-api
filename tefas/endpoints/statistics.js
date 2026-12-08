import { header, Urls } from "../constants.js";
import { _tefas_fetch } from "../tefas_fetch.js"


/** @class */
export class TefasStatistics {
    /**
     * Returns the list of all funds on TEFAS
     * @route /api/statistics/tefas/getFplFonList
     * @returns {JSON} An array containing all funds with their relative informations
     */
    static async fetchFundList() {
        let response = await _tefas_fetch(
           Urls.fund_list_url,
            {
                method: "POST",
                headers: header,
                body: "{}"
            },
            this.fetchFundList.name
        )

        return response?.["data"]
    }

    /**
     * Returns the list of all forex currencies used for the website
     * @route /api/statistics/tefas/getFplDovizList/v2
     * @returns {JSON} An array containing the currencies
     */
    static async fetchForexList() {
        let response = await _tefas_fetch(
            Urls.forex_list_url,
            {
                method: "POST",
                headers: header,
                body: `{"fonKodu":"","dil":"TR"}` // Website actually uses this body
            },
            this.fetchForexList.name
        )

        return response?.["data"]
    }

    /**
     * Returns the list of the all funds with their corresponding trading volumes
     * within a given week of a given year
     * @route /api/statistics/tefas/getFplFonBazliIslemHacmi
     * @param {Number} week Week of the year (e.g. 50 for 50th week of the year)
     * @param {Number} year The year to fetch the data from
     * @returns {JSON} An array containing the fund names, fund codes,
     * their trading volumes and their trading volume percentages
     */ 
    static async fetchFundBasedVolume(week, year) {
        let response = await _tefas_fetch(
            Urls.fund_based_volume_url,
            {
                method: "POST",
                headers: header,
                body: `{"dil":"TR", "hafta": "${week}", "yil": "${year}"}`
            },
            this.fetchFundBasedVolume.name
        )

        return response?.["data"]
    }

    /**
     * Returns the list of the all the TEFAS members with their corresponding trading volumes
     * within a given week of a given year
     * @route /api/statistics/tefas/getFplUyeBazliIslemHacmi
     * @param {Number} week Week of the year (e.g. 50 for 50th week of the year)
     * @param {Number} year The year to fetch the data from
     * @returns {JSON} An array containing the member names, member codes,
     * their trading volumes and their trading volume percentages
     */ 
    static async fetchMemberBasedVolume(week, year) {
        let response = await _tefas_fetch(
            Urls.member_based_volume_url,
            {
                method: "POST",
                headers: header,
                body: `{"dil":"TR", "hafta": "${week}", "yil": "${year}"}`
            },
            this.fetchMemberBasedVolume.name
        )

        return response?.["data"]
    }
};