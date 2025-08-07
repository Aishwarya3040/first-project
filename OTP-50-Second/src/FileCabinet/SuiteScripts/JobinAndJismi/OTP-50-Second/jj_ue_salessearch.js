/**
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(['N/log', 'N/search'],
    /**
 * @param{log} log
 * @param{search} search
 */
    (log, search) => {
        /**
         * Defines the function definition that is executed before record is loaded.
         * @param {Object} scriptContext
         * @param {Record} scriptContext.newRecord - New record
         * @param {string} scriptContext.type - Trigger type; use values from the context.UserEventType enum
         * @param {Form} scriptContext.form - Current form
         * @param {ServletRequest} scriptContext.request - HTTP request information sent from the browser for a client action only.
         * @since 2015.2
         */
        const beforeLoad = (scriptContext) => {
try{
     const salesSearch = search.create({
    type: search.Type.SALES_ORDER,
    filters: [['status','anyof','SalesOrd:B']],
    columns: [
        'tranid',
        'amount',
        'trandate',
        'entity',
        'subsidiary'
     ]

    
});
salesSearch.run().each(result => {
                    const name = result.getText('entity');
                    const documentNumber = result.getValue('tranid');
                    const amount=result.getValue('amount');
                    const subsidiary=result.getValue('subsidiary');
                    const date=result.getVlaue('trandate');

});

log.debug('salesorder',
                        `name: ${entity}, subsidiary: ${subsidiary},amount: ${amount},date:${trandate},documentNumber${tranid}`
                    );
 
                    return true;
                
 
                }catch (error) {
                log.error('Customer Search Failed', error.message);
            }
        
 
        }

        /**
         * Defines the function definition that is executed before record is submitted.
         * @param {Object} scriptContext
         * @param {Record} scriptContext.newRecord - New record
         * @param {Record} scriptContext.oldRecord - Old record
         * @param {string} scriptContext.type - Trigger type; use values from the context.UserEventType enum
         * @since 2015.2
         */
        const beforeSubmit = (scriptContext) => {

        }

        /**
         * Defines the function definition that is executed after record is submitted.
         * @param {Object} scriptContext
         * @param {Record} scriptContext.newRecord - New record
         * @param {Record} scriptContext.oldRecord - Old record
         * @param {string} scriptContext.type - Trigger type; use values from the context.UserEventType enum
         * @since 2015.2
         */
        const afterSubmit = (scriptContext) => {

        
 
}


 

        return {beforeLoad, beforeSubmit, afterSubmit}

    });
