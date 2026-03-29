import time
import threading
from kubernetes import client, config, watch

# Load kube config from default location
config.load_incluster_config()  # For running inside cluster
# config.load_kube_config()    # Uncomment for local testing

crd_api = client.CustomObjectsApi()

def watch_chatrooms():
    w = watch.Watch()
    for event in w.stream(crd_api.list_namespaced_custom_object,
                          group="streamify.anushkaa.io",
                          version="v1alpha1",
                          namespace="default",
                          plural="chatrooms"):
        obj = event['object']
        event_type = event['type']
        name = obj['metadata']['name']
        spec = obj.get('spec', {})
        print(f"Event: {event_type} ChatRoom: {name} Spec: {spec}")
        # Here you could call your backend API to create a chat channel, etc.

if __name__ == "__main__":
    print("Starting ChatRoom controller...")
    t = threading.Thread(target=watch_chatrooms)
    t.start()
    while True:
        time.sleep(60) 