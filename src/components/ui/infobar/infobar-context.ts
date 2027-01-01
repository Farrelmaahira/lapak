"use client";

import * as React from "react";
import { type InfobarContextProps } from "./infobar-types";

const InfobarContext = React.createContext<InfobarContextProps | null>(null);

export default InfobarContext;
