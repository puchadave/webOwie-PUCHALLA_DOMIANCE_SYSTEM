import os
import stripe
from fastapi import APIRouter, Request, Header

router = APIRouter()
STRIPE_WEBHOOK_SECRET = os.getenv("STRIPE_WEBHOOK_SECRET")

@router.post("/webhook/stripe")
async def stripe_webhook(request: Request, stripe_signature: str = Header(None)):
    payload = await request.body()
    try:
        event = stripe.Webhook.construct_event(
            payload, stripe_signature, STRIPE_WEBHOOK_SECRET
        )
        if event['type'] == 'checkout.session.completed':
            session = event['data']['object']
            await trigger_tenant_provisioning(session['customer_details']['email'], session['subscription'])
        return {"status": "success"}
    except Exception as e:
        return {"status": "error", "message": str(e)}

async def trigger_tenant_provisioning(email, sub_id):
    # Initialisierung der ARA-Kette
    tenant_id = db.create_new_tenant(email, sub_id)
    await ara_manager.provision_new_instance(tenant_id)
    await mail_predator.send_welcome(email)
