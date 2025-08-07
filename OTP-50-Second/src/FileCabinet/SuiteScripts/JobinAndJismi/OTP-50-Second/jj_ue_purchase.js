/**
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(['N/log', 'N/record'],
    /**
 * @param{log} log
 * @param{record} record
 */
    (log, record) => {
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
    let po= record.create({
        type: record.Type.PURCHASE_ORDER,
        isDynamic:true
    
    });
    let vendor=po.setValue({
        fieldId: 'entity',
    value: 40
    });

    let subsidiary=po.setValue({
        fieldId: 'subsidiary',
        value:1
    });
    let location=po.setValue({
        fieldId: 'location',
        value:1
    });
      let item=po.selectNewLine({
            sublistId: 'item'
        });
 po.setCurrentSublistValue({
            sublistId: 'item',
            fieldId: 'item',
            value: 169
        });
        po.setCurrentSublistValue({
            sublistId: 'item',
            fieldId: 'quantity',
            value: 1
        });
        po.setCurrentSublistValue({
            sublistId: 'item',
            fieldId: 'amount',
            value: 2000
        });
po.commitLine({
            sublistId: 'item'
        });
        let poId = po.save();
        log.debug('Purchase Order Created', 'ID: ' + poId + ', Vendor ID: ' + vendor);
}catch(e){
    log.error('error creating a purchase order',e.message)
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
