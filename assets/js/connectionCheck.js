jQuery(function ($) {
    
    $('.coinsnap-check-link').click(function(){
        connectionCheck(true);
    });
    
    connectionCheck(false);
    
    function connectionCheck(webhookCheck = false){
        
        let ajaxurl = coinsnap_ajax.ajax_url;
        let data = {
            action: 'coinsnap_connection_handler',
            webhookCheck: webhookCheck,
            _wpnonce: coinsnap_ajax.nonce
        };
        
        if(webhookCheck){
            data.provider = $('#coinsnap_provider').val();
            data.storeId = ($('#coinsnap_provider').val() === 'btcpay')? $('#btcpay_store_id').val() : $('#coinsnap_store_id').val();
            data.apiKey = ($('#coinsnap_provider').val() === 'btcpay')? $('#btcpay_api_key').val() : $('#coinsnap_api_key').val();
        }

        jQuery.post( ajaxurl, data, function( response ){

            connectionCheckResponse = $.parseJSON(response);
            let resultClass = (connectionCheckResponse.result === true)? 'success' : 'error';

            if($('#coinsnapConnectionStatus').length){
                $('#coinsnapConnectionStatus').html('<span class="'+resultClass+'">'+ connectionCheckResponse.message +'</span>');
            }
        });
        
    }
    
    
});

