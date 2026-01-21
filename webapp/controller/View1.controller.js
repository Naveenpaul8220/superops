sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/m/CustomListItem",
    "sap/m/HBox",
    "sap/m/VBox",
    "sap/m/Avatar",
    "sap/m/Text",
    "sap/ui/core/Icon",
    "sap/ui/model/json/JSONModel"
],
    function (Controller, MessageToast, MessageBox, CustomListItem, HBox, VBox, Avatar, Text, Icon, JSONModel) {
        "use strict";

        return Controller.extend("superops.controller.View1", {
           onInit: function () {

    // UI model (ChatGPT-type display)
    const oModel = new JSONModel({
        typedText: ""
    });

    this.getView().setModel(oModel, "statusModel");

    // Start SSE
    this.startSSE();
},

startSSE: function () {

    // Close any previous connection
    if (this.oEventSource) {
        this.oEventSource.close();
    }

    const sURL = "http://localhost:8080/stream/346311ca-3c78-49a2-af7c-c0ee18c7fb6f";
    console.log("Connecting to SSE:", sURL);

    this.oEventSource = new EventSource(sURL);

    // --- On Message ---
    this.oEventSource.onmessage = (oEvent) => {
        console.log("SSE Received:", oEvent.data);

        // Parse outer JSON
        let outer;
        try {
            outer = JSON.parse(oEvent.data);
        } catch (e) {
            console.error("Invalid SSE outer JSON:", e);
            return;
        }

        // Parse inner JSON
        let inner;
        try {
            inner = JSON.parse(outer.data);
        } catch (e) {
            inner = { event: "unknown", data: outer.data };
        }

        const messageText = inner.data || "";

        // Write with ChatGPT typing animation
        this.typeText(messageText);
    };

    // --- On Open ---
    this.oEventSource.onopen = () => {
        console.log("SSE connected");
    };

    // --- On Error (Auto Reconnect) ---
    this.oEventSource.onerror = (err) => {
        console.error("SSE Error. Reconnecting in 2 seconds...", err);

        this.oEventSource.close();
        this.oEventSource = null;

        setTimeout(() => {
            // this.startSSE();  // enable if you want autoreconnect
        }, 2000);
    };
},

// --- ChatGPT Typing Animation ---
typeText: function (fullText) {
    const oModel = this.getView().getModel("statusModel");

    let i = 0;
    let current = "";

    // reset
    oModel.setProperty("/typedText", "");

    const interval = setInterval(() => {
        current += fullText.charAt(i);
        oModel.setProperty("/typedText", current);

        i++;

        if (i >= fullText.length) {
            clearInterval(interval); // done
        }
    }, 20);  // typing speed
},

onExit: function () {
    if (this.oEventSource) {
        this.oEventSource.close();
    }
},

















            onLoginPress: function () {
                const sUsername = this.byId("usernameInput").getValue();
                const sPassword = this.byId("passwordInput").getValue();

                if (!sUsername || !sPassword) {
                    sap.m.MessageToast.show("Please enter both username and password.");
                    return;
                }

                sap.m.MessageToast.show("Logging in as " + sUsername + "...");
                this.getOwnerComponent().getRouter().navTo("RouteDashBoard");
            },

            onForgotPassword: function () {
                sap.m.MessageToast.show("Password recovery process triggered.");
            },

            onRegister: function () {
                sap.m.MessageToast.show("Registration process triggered.");
            },

            onTogglePasswordVisibility: function () {
                var oPwdInput = this.byId("passwordInput");
                var oBtn = this.byId("togglePwdBtn");

                if (oPwdInput.getType() === "Password") {
                    oPwdInput.setType("Text");
                    oBtn.setIcon("sap-icon://hide");
                    oBtn.setTooltip("Hide Password");
                } else {
                    oPwdInput.setType("Password");
                    oBtn.setIcon("sap-icon://show");
                    oBtn.setTooltip("Show Password");
                }
            },



        });
    });
