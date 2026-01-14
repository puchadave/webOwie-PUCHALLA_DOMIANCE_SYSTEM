from fastapi import WebSocket

class ContextBindingManager:
    def __init__(self, session_manager):
        self.session_manager = session_manager

    async def bind_context(self, session_id, context_data):
        # Broadcast Context-Change an alle Screens der Session
        await self.session_manager.broadcast_to_session(
            session_id,
            {"action": "UPDATE_CONTEXT", "context": context_data}
        )

# WebSocket-Endpoint für Context-Binding
async def context_binding_ws(websocket: WebSocket, session_manager):
    await session_manager.connect(websocket)
    try:
        while True:
            data = await websocket.receive_json()
            if data.get("type") == "CONTEXT_BIND":
                await session_manager.broadcast_to_session(
                    data["session_id"],
                    {"action": "UPDATE_CONTEXT", "context": data["context"]}
                )
    except Exception:
        session_manager.disconnect(websocket)
